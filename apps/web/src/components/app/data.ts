import { useSyncExternalStore } from "react";
import useSWR, { type SWRConfiguration } from "swr";
import { ApiError } from "@/lib/client";
import { newest, type Room, readSummaries, toRooms } from "@/lib/rooms";
import { type Person, pages, social } from "@/lib/social";

export type { Room };

/** What every read shares. A gateway minute holds 180 requests, so a refusal
 * waits it out instead of asking again at once. */
export const reading: SWRConfiguration = {
  fetcher: (path: string) => social(path),
  dedupingInterval: 2000,
  focusThrottleInterval: 30000,
  onErrorRetry: (error, _key, _config, revalidate, { retryCount }) => {
    const refused = error instanceof ApiError && error.status < 500;
    if (refused && error.status !== 429) return;
    if (retryCount > 6) return;
    setTimeout(
      () => revalidate({ retryCount }),
      refused ? 20000 : Math.min(30000, 2000 * 2 ** retryCount),
    );
  },
};

/** Someone's profile, asked for once and kept. `null` is someone who left. */
export function usePerson(id?: string) {
  return useSWR<Person | null>(
    id ? `profiles/${id}` : null,
    async (path: string) => {
      try {
        return (await social(path)).profile ?? null;
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) return null;
        throw e;
      }
    },
    {
      revalidateOnFocus: false,
      revalidateIfStale: false,
      revalidateOnReconnect: false,
    },
  );
}

async function rooms() {
  const [matches, plans] = await Promise.all([
    pages("matches?page_size=50", (r) => r.matches),
    pages("plans?mine=true&page_size=50", (r) => r.plans),
  ]);
  return toRooms(matches, plans);
}
const summaries = (list: Room[]) =>
  readSummaries(list, (body) =>
    social("conversations/summaries", "POST", body),
  );

const nothing = () => () => {};
/** False on the server and for the first look in the browser. What depends on
 * the reader's own clock is only drawn after it. */
export const useHydrated = () =>
  useSyncExternalStore(
    nothing,
    () => true,
    () => false,
  );

/** Every chat with its latest message, newest first. The menu's badge and the
 * list read the same copy. */
export function useRooms(open = false) {
  const list = useSWR("rooms", rooms, { refreshInterval: 60000 });
  const latest = useSWR(
    list.data?.length ? ["summaries", ...list.data.map((r) => r.id)] : null,
    () => summaries(list.data ?? []),
    { refreshInterval: open ? 15000 : 45000, keepPreviousData: true },
  );
  const shown = useHydrated();
  const all = shown ? newest(list.data ?? [], latest.data) : [];
  return {
    rooms: all,
    ready: shown && !!list.data && (!list.data.length || !!latest.data),
    error: list.error ?? latest.error,
    refresh: () => Promise.all([list.mutate(), latest.mutate()]),
    unread: all.filter(
      (r) => r.summary?.has_unread_incoming ?? r.summary?.unread,
    ).length,
  };
}
const subscribe = (notify: () => void) => {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
};
export const useOnline = () =>
  useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
