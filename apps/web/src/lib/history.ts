import { type Message, type Payload, pageURL } from "./social";

export type Thread = { list: Message[]; from: bigint; start: boolean };
type Ask = (path: string) => Promise<Payload>;
export const NONE = BigInt(0);

export async function after(ask: Ask, path: string, from: bigint) {
  const list: Message[] = [];
  let token = from > NONE ? String(from) : "";
  do {
    const page = await ask(pageURL(`${path}/messages?page_size=50`, token));
    list.push(...(page.messages ?? []));
    const next = page.next_page_token ?? "";
    if (next && next === token) throw Error();
    token = next;
  } while (token);
  return list;
}

/** The gateway only reads forward from a sequence, and sequences are shared by
 * every chat. So the recent end is found by looking back further each time,
 * instead of reading years of messages to show the last ten. */
export async function recent(
  ask: Ask,
  path: string,
  last: bigint,
): Promise<Thread> {
  for (let span = BigInt(60); ; span *= BigInt(8)) {
    const from = last > span ? last - span : NONE;
    const list = await after(ask, path, from);
    if (from === NONE || list.length >= 25)
      return { list, from, start: from === NONE };
  }
}
