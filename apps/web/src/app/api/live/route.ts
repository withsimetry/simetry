import type { NextRequest } from "next/server";
import WebSocket from "ws";
import { apiOrigin, cookie, sameOrigin } from "@/lib/gateway";

export const runtime = "nodejs";
export const maxDuration = 60;

// The browser only receives invalidations. REST rechecks room access and
// retrieves the ordered messages after the last delivered sequence.
export function POST(req: NextRequest) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  const session = req.cookies.get(cookie("session_token"))?.value;
  if (!session) return new Response(null, { status: 401 });
  const query = req.nextUrl.searchParams,
    path = query.get("room") ?? "",
    cursor = query.get("after") || "0";
  if (
    !/^(matches|plans)\/[a-zA-Z0-9_-]{1,90}$/.test(path) ||
    !/^\d{1,19}$/.test(cursor)
  )
    return new Response(null, { status: 400 });
  const url = new URL(`/v1/${path}/live`, apiOrigin());
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  url.searchParams.set("page_token", cursor);
  const socket = new WebSocket(url, {
    headers: { Authorization: `Bearer ${session}` },
    handshakeTimeout: 6000,
    maxPayload: 65536,
    perMessageDeflate: false,
  });
  let stop: (cancelled?: boolean) => void = () => {};
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const enc = new TextEncoder();
      let closed = false;
      const emit = (value: string) => {
        if (!closed) controller.enqueue(enc.encode(`${value}\n`));
      };
      const heartbeat = setInterval(() => emit("ping"), 12000);
      const timer = setTimeout(() => stop(), 50000);
      stop = (cancelled = false) => {
        if (closed) return;
        closed = true;
        clearInterval(heartbeat);
        clearTimeout(timer);
        req.signal.removeEventListener("abort", abort);
        if (socket.readyState !== WebSocket.CLOSED) socket.terminate();
        if (!cancelled) controller.close();
      };
      const abort = () => stop();
      socket.on("open", () => emit("ready"));
      socket.on("message", () => emit("update"));
      socket.on("close", (code) => {
        if (code === 1008) emit("revoked");
        stop();
      });
      socket.on("error", () => stop());
      req.signal.addEventListener("abort", abort, { once: true });
      if (req.signal.aborted) stop();
    },
    cancel() {
      stop(true);
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "private, no-store, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
