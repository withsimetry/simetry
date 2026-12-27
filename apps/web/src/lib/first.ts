import { cookies, headers } from "next/headers";
import { cookie, gateway } from "./gateway";
import { recent } from "./history";
import { newest, readSummaries, toRooms } from "./rooms";
import { type Payload, pageURL } from "./social";

/** What a page needs first, read on the server and sent along with it. Each
 * entry is an SWR key and its data. */
export type First = [key: string | string[], data: unknown][];
type Read = (path: string, method?: string, data?: object) => Promise<Payload>;

/** Only for a page opened from its address. Moving inside the app must not
 * wait for the server, and has its data in memory. Anything slow or refused is
 * left for the browser to ask, which also shows what went wrong. */
async function first(read: (ask: Read) => Promise<First>): Promise<First> {
  if ((await headers()).get("sec-fetch-dest") !== "document") return [];
  const token = (await cookies()).get(cookie("session_token"))?.value;
  if (!token) return [];
  const ask: Read = async (path, method = "GET", data) => {
    const r = await gateway(path, method, data, token);
    if (!r.ok) throw Error();
    return r.json();
  };
  const late = new Promise<First>((give) => setTimeout(give, 1200, []));
  return Promise.race([read(ask).catch((): First => []), late]);
}

export const firstDate = () =>
  first((ask) =>
    Promise.all(
      ["discovery", "discovery/filters", "billing/entitlements"].map(
        async (key): Promise<First[number]> => [key, await ask(key)],
      ),
    ),
  );

export const firstPlans = () =>
  first(async (ask) => {
    // Most campuses are in western Indonesia. Elsewhere the day can differ, and
    // then the browser asks for its own.
    const day = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
    }).format(new Date());
    const list = "plans?page_size=24";
    const today = `${list}&date_from=${day}&date_to=${day}`;
    const [all, now] = await Promise.all([ask(list), ask(today)]);
    return [
      [`$inf$${list}`, [all]],
      [today, now],
    ];
  });

export const firstChats = () =>
  first(async (ask) => {
    async function every<T>(path: string, items: (p: Payload) => T[]) {
      const out: T[] = [];
      let token = "";
      do {
        const page = await ask(pageURL(path, token));
        out.push(...items(page));
        token = page.next_page_token ?? "";
      } while (token);
      return out;
    }
    const [matches, plans] = await Promise.all([
      every("matches?page_size=50", (p) => p.matches ?? []),
      every("plans?mine=true&page_size=50", (p) => p.plans ?? []),
    ]);
    const list = toRooms(matches, plans);
    if (!list.length) return [["rooms", list]];
    const latest = await readSummaries(list, (body) =>
      ask("conversations/summaries", "POST", body),
    );
    const partners = newest(list, latest).flatMap((r) => r.partner ?? []);
    // The names on the first screen: those written to, and the new matches.
    const written = new Set(
      list.filter((r) => latest[r.id]?.last_message).map((r) => r.partner),
    );
    const names = [
      ...partners.filter((id) => written.has(id)).slice(0, 7),
      ...partners.filter((id) => !written.has(id)).slice(0, 5),
    ];
    const people = await Promise.all(
      names.map(async (id): Promise<First> => {
        const person = await ask(`profiles/${id}`).catch(() => null);
        return person ? [[`profiles/${id}`, person.profile ?? null]] : [];
      }),
    );
    return [
      ["rooms", list],
      [["summaries", ...list.map((r) => r.id)], latest],
      ...people.flat(),
    ];
  });

/** The end of one chat. Only those in it get an answer from the gateway. */
export const firstThread = (kind: "matches" | "plans", id: string) =>
  first(async (ask) => {
    const out = await ask("conversations/summaries", "POST", {
      match_ids: kind === "matches" ? [id] : [],
      plan_ids: kind === "plans" ? [id] : [],
    });
    const last = out.conversations?.[0]?.last_message?.sequence;
    if (!last) return [];
    const path = `${kind}/${id}`;
    return [[["thread", path], await recent(ask, path, BigInt(last))]];
  });
