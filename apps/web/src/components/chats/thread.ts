import { useRef, useState } from "react";
import useSWR, { unstable_serialize, useSWRConfig } from "swr";
import { after, NONE, recent, type Thread } from "@/lib/history";
import { type Message, social } from "@/lib/social";

// Opened chats stay in memory: going back to one shows it at once.
const threads = new Map<string, Thread>();
const seq = (m: Message) => BigInt(m.sequence);
const merge = (a: Message[], b: Message[]) =>
  [...new Map([...a, ...b].map((m) => [m.id, m])).values()].sort((x, y) =>
    seq(x) < seq(y) ? -1 : 1,
  );

async function earlier(path: string, now: Thread): Promise<Thread> {
  const first = now.list.length ? seq(now.list[0]) : now.from;
  const end = now.list.length ? seq(now.list[now.list.length - 1]) : first;
  const spread =
    (end - first) / BigInt(Math.max(1, now.list.length)) + BigInt(1);
  for (let span = spread * BigInt(40) + BigInt(40); ; span *= BigInt(8)) {
    const from = now.from > span ? now.from - span : NONE;
    const found: Message[] = [];
    let token = from;
    for (;;) {
      const page = await social(
        `${path}/messages?page_size=50${token > NONE ? `&page_token=${token}` : ""}`,
      );
      const batch = page.messages ?? [];
      found.push(...batch.filter((m) => seq(m) < first));
      if (!page.next_page_token || batch.some((m) => seq(m) >= first)) break;
      token = seq(batch[batch.length - 1]);
    }
    if (from === NONE || found.length)
      return {
        list: merge(found, threads.get(path)?.list ?? now.list),
        from,
        start: from === NONE,
      };
  }
}

export function useThread(
  path: string,
  me: string,
  /** Where the chat ends, or null while that is still being asked. */
  last: string | null,
  live = false,
) {
  // What came with the page, or was read here before.
  const { fallback } = useSWRConfig();
  const given: Thread | undefined =
    threads.get(path) ?? fallback[unstable_serialize(["thread", path])];
  const cursor = useRef(given?.list.at(-1)?.sequence ?? "");
  const read = useRef("");
  const [loading, load] = useState(false);
  const guard = useRef(false);
  // Without the end, all of the history would have to be read from its start.
  const key = last === null && !given ? null : ["thread", path];
  const { data, error, mutate } = useSWR(
    key,
    async () => {
      const known = threads.get(path) ?? given;
      const thread = known
        ? {
            ...known,
            list: merge(
              known.list,
              await after(social, path, BigInt(cursor.current || "0")),
            ),
          }
        : await recent(social, path, BigInt(last || "0"));
      threads.set(path, {
        ...thread,
        // An earlier page or a sent message may have landed meanwhile.
        list: merge(threads.get(path)?.list ?? [], thread.list),
      });
      const kept = threads.get(path) ?? thread;
      const latest = kept.list.at(-1)?.sequence;
      if (latest) cursor.current = latest;
      // Only their messages can be marked read, and a mark that fails says
      // nothing about whether the chat still exists.
      const theirs = kept.list.findLast((m) => m.sender_id !== me)?.sequence;
      if (theirs && !document.hidden && read.current !== theirs) {
        read.current = theirs;
        await social(`${path}/read`, "PUT", { sequence: theirs }).catch(() => {
          read.current = "";
        });
      }
      return { ...kept };
    },
    {
      fallbackData: given,
      refreshInterval: live ? 30000 : 5000,
      dedupingInterval: 500,
      revalidateOnMount: true,
    },
  );
  async function more() {
    const now = threads.get(path) ?? given;
    if (!now || now.start || guard.current) return;
    guard.current = true;
    load(true);
    try {
      const next = await earlier(path, now);
      threads.set(path, next);
      await mutate({ ...next }, { revalidate: false });
    } catch {
      /* The next scroll to the top asks again. */
    } finally {
      load(false);
      guard.current = false;
    }
  }
  return { thread: data, error, refresh: mutate, more, loading, cursor };
}
export function arrive(path: string, message: Message) {
  const now = threads.get(path);
  if (now) threads.set(path, { ...now, list: merge(now.list, [message]) });
}
export const forget = (path: string) => threads.delete(path);
