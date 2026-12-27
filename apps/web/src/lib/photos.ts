import { ApiError } from "./client";

// Photos are private and served with no-store, so they are kept only in this
// tab's memory. Each one is asked for once: the gateway counts every request
// against the member's minute.
const kept = new Map<string, Promise<string>>();
const LIMIT = 160;
const LANES = 6;
let running = 0;
const queue: (() => void)[] = [];

async function lane<T>(work: () => Promise<T>) {
  if (running >= LANES) await new Promise<void>((next) => queue.push(next));
  running++;
  try {
    return await work();
  } finally {
    running--;
    queue.shift()?.();
  }
}

export function picture(key: string, load: () => Promise<Response>) {
  const known = kept.get(key);
  if (known) {
    kept.delete(key);
    kept.set(key, known);
    return known;
  }
  const url = lane(async () =>
    URL.createObjectURL(await (await load()).blob()),
  );
  kept.set(key, url);
  url.catch(() => kept.delete(key));
  if (kept.size > LIMIT) {
    const [oldest, stale] = kept.entries().next().value ?? [];
    if (oldest) kept.delete(oldest);
    void stale?.then(URL.revokeObjectURL).catch(() => {});
  }
  return url;
}

/** Worth trying again by itself: the server was busy or out of reach. */
export const passing = (e: unknown) =>
  !(e instanceof ApiError) || e.status === 429 || e.status >= 500;
