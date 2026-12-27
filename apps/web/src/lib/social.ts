import directory from "./campuses.json";
import type { Profile, Words } from "./client";
import { ApiError } from "./client";
export type Person = Profile & {
  account_id: string;
  campus_id?: string;
  photo_id?: string;
  note?: string;
};
export type Category = keyof Words["planCategory"];
export type Plan = {
  id: string;
  category: Category;
  title: string;
  details?: string;
  host: Person;
  date?: string;
  place?: string;
  spots: number;
  has_cover?: boolean;
  members?: Person[];
  requests?: Person[];
  status?: "open" | "locked" | "cancelled" | "ended";
  audience?: string;
  targets?: { campus_id: string; faculty_ids?: string[] }[];
  gender?: string;
  my_role?: "host" | "member" | "requested" | "none";
};
export type Message = {
  id: string;
  sender_id: string;
  body: string;
  sequence: string;
  sent_at: string;
  media_id?: string;
  media_type?: string;
  is_reply?: boolean;
  reply_to_message_id?: string;
};
export type Match = { id: string; partner_id: string; matched_at?: string };
export type Summary = {
  room_id: string;
  last_message?: Message;
  unread?: boolean;
  has_unread_incoming?: boolean;
};
export type Payload = {
  entitlements?: { tier?: string; expires_at?: string };
  privacy?: { incognito?: boolean };
  unlocked?: boolean;
  minimum_decisions?: number;
  photos?: { photo_id: string; decisions: number; likes?: number }[];
  totals?: { seen?: number; liked?: number; matches?: number };

  next_page_token?: string;
  plan?: Plan;
  plans?: Plan[];
  match?: Match;
  matches?: Match[];
  messages?: Message[];
  message?: Message;
  conversations?: Summary[];
  receipts?: { account_id: string; sequence: string }[];
  profile?: Person;
  profiles?: Person[];
  likes_remaining?: number;
  likes_reset_at?: string;
  campus_email?: string;
  personal_email?: string;
  has_password?: boolean;
  providers?: string[];
  emails?: string[];
  photo_ids?: string[];
  total?: number;
  revealed?: boolean;
  previews?: string[];
  members?: Person[];
  filters?: Record<string, unknown> & {
    looking_for?: string[];
    campus_ids?: string[];
  };
};
export const campus = (id?: string) =>
  id ? ((directory as Record<string, string>)[id] ?? id) : "";
export const randomKey = () => crypto.randomUUID().replaceAll("-", "");
export const pageURL = (path: string, token: string) =>
  token
    ? `${path}${path.includes("?") ? "&" : "?"}page_token=${encodeURIComponent(token)}`
    : path;
export async function call(
  path: string,
  method = "GET",
  data?: object,
  key?: string,
) {
  const bin = data instanceof Blob;
  const r = await fetch(
    `/api/social?${new URLSearchParams({ path, method })}`,
    {
      method: "POST",
      headers: {
        "Content-Type": bin ? data.type : "application/json",
        ...(key ? { "Idempotency-Key": key } : {}),
      },
      body: bin ? data : JSON.stringify(data ?? {}),
    },
  );
  if (!r.ok) {
    // The page they were on opens again once they are back in.
    if (r.status === 401)
      location.replace(
        `/?next=${encodeURIComponent(location.pathname + location.search)}`,
      );
    throw new ApiError(
      path,
      r.status,
      (await r.json().catch(() => ({}))).error,
    );
  }
  return r;
}
export async function social(
  path: string,
  method = "GET",
  data?: object,
  key?: string,
): Promise<Payload> {
  return (await call(path, method, data, key)).json();
}
export function message(t: Words, e: unknown) {
  if (!(e instanceof ApiError)) return t.errorNetwork;
  if (e.status === 429 && e.action === "likes") return t.emptyLimit;
  if (e.status === 429 && e.action === "plans") return t.planLimit;
  if (e.status === 429) return t.waitNotice;
  if (e.status >= 500) return t.serverError;
  if (e.status === 422 && e.action.startsWith("plans"))
    return e.reason === "content_rejected"
      ? t.errorContentRejected
      : t.planNotAllowed;
  if (e.status === 404) return t.missing;
  if (e.status === 409) return t.conflict;
  if (e.status === 403 || e.status === 402) return t.restricted;
  if (e.action === "video") return t.webVideoLimit;
  if (e.status === 413) return t.uploadError;
  return e.messageFor(t);
}
export async function pages<T>(
  path: string,
  items: (p: Payload) => T[] | undefined,
  initialToken = "",
) {
  let token = initialToken;
  const result: T[] = [],
    seen = new Set<string>();
  do {
    const page = await social(pageURL(path, token));
    result.push(...(items(page) ?? []));
    token = page.next_page_token ?? "";
    if (seen.has(token) || seen.size >= 200) throw Error();
    seen.add(token);
  } while (token);
  return result;
}
