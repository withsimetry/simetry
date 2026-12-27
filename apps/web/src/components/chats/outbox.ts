import { useSyncExternalStore } from "react";
import { ApiError } from "@/lib/client";
import { type Message, randomKey, social } from "@/lib/social";

/** What was sent from here and has not arrived yet. It outlives the chat's
 * screen, so changing rooms never loses a message, and every item keeps its key
 * so sending it again cannot post it twice. */
export type Letter = {
  key: string;
  body: string | Blob;
  preview?: string;
  at: string;
  failed?: unknown;
};
const boxes = new Map<string, Letter[]>();
const busy = new Set<string>();
const listeners = new Set<() => void>();
const none: Letter[] = [];
function put(path: string, next: Letter[]) {
  boxes.set(path, next);
  for (const tell of listeners) tell();
}
const of = (path: string) => boxes.get(path) ?? none;
const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => listeners.delete(tell);
};
export const useOutbox = (path: string) =>
  useSyncExternalStore(
    subscribe,
    () => of(path),
    () => none,
  );

type Arrived = (path: string, message: Message) => void;
/** One at a time, in the order written. A dead connection stops the queue; a
 * message that was refused lets the rest through. */
async function flush(path: string, arrived: Arrived) {
  if (busy.has(path)) return;
  busy.add(path);
  try {
    for (;;) {
      const item = of(path).find((l) => !l.failed);
      if (!item) return;
      try {
        const { message } =
          typeof item.body === "string"
            ? await social(`${path}/messages`, "POST", {
                body: item.body,
                idempotency_key: item.key,
              })
            : await social(`${path}/media`, "POST", item.body, item.key);
        if (message) arrived(path, message);
        discard(path, item.key);
      } catch (failed) {
        const refused =
          failed instanceof ApiError &&
          failed.status < 500 &&
          failed.status !== 429;
        put(
          path,
          of(path).map((l) =>
            l.key === item.key || (!refused && !l.failed)
              ? { ...l, failed }
              : l,
          ),
        );
      }
    }
  } finally {
    busy.delete(path);
  }
}
export function send(path: string, body: string | Blob, arrived: Arrived) {
  put(path, [
    ...of(path),
    {
      key: randomKey(),
      body,
      preview: typeof body === "string" ? undefined : URL.createObjectURL(body),
      at: new Date().toISOString(),
    },
  ]);
  void flush(path, arrived);
}
export function resend(path: string, arrived: Arrived) {
  put(
    path,
    of(path).map((l) => ({ ...l, failed: undefined })),
  );
  void flush(path, arrived);
}
export function discard(path: string, key: string) {
  const gone = of(path).find((l) => l.key === key);
  if (gone?.preview) URL.revokeObjectURL(gone.preview);
  put(
    path,
    of(path).filter((l) => l.key !== key),
  );
}

/** Unsent words survive a reload of this tab. Signing out clears them. */
export const draft = {
  read: (path: string) => {
    try {
      return sessionStorage.getItem(`draft:${path}`) ?? "";
    } catch {
      return "";
    }
  },
  write: (path: string, text: string) => {
    try {
      if (text) sessionStorage.setItem(`draft:${path}`, text);
      else sessionStorage.removeItem(`draft:${path}`);
    } catch {}
  },
};
