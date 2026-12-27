import { type RefObject, useEffect } from "react";

export function useLive(
  room: string,
  enabled: boolean,
  cursor: RefObject<string>,
  refresh: () => Promise<unknown>,
  connected: (value: boolean) => void,
) {
  useEffect(() => {
    if (!enabled) return;
    let stopped = false,
      controller: AbortController | undefined,
      timer: ReturnType<typeof setTimeout> | undefined,
      failures = 0;
    let pending = false,
      busy = false;
    async function update() {
      pending = true;
      if (busy) return;
      busy = true;
      try {
        while (pending && !stopped) {
          pending = false;
          await refresh();
        }
      } catch {
        /* SWR renders errors and retries via REST. */
      } finally {
        busy = false;
      }
    }
    async function start() {
      if (document.hidden || stopped || controller) return;
      const active = new AbortController();
      controller = active;
      let ready = false;
      try {
        const response = await fetch(
          `/api/live?${new URLSearchParams({ room, after: cursor.current })}`,
          { method: "POST", signal: active.signal },
        );
        if (!response.ok || !response.body) return;
        const reader = response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        let buffer = "";
        while (!active.signal.aborted) {
          const part = await reader.read();
          if (part.done || stopped || active.signal.aborted) break;
          const rows = (buffer + part.value).split("\n");
          buffer = rows.pop() ?? "";
          for (const event of rows) {
            if (event === "ready") {
              connected(true);
              ready = true;
              failures = 0;
            }
            if (event === "update" || event === "revoked") void update();
          }
        }
      } catch {
        /* Polling remains active during transport failures. */
      } finally {
        if (controller === active) {
          controller = undefined;
          connected(false);
          if (!stopped && !document.hidden)
            timer = setTimeout(
              start,
              ready
                ? 500
                : Math.min(30000, 1500 * 2 ** Math.min(5, failures++)),
            );
        }
      }
    }
    function pause() {
      clearTimeout(timer);
      controller?.abort();
      controller = undefined;
      connected(false);
    }
    function visibility() {
      if (document.hidden) pause();
      else {
        void update();
        void start();
      }
    }
    document.addEventListener("visibilitychange", visibility);
    void start();
    return () => {
      stopped = true;
      pause();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [room, enabled, cursor, refresh, connected]);
}
