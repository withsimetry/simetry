import { cookies } from "next/headers";
import { cache } from "react";
import { complete, type Language, type Profile } from "./client";
import { cookie, gateway } from "./gateway";

export type Member =
  | { state: "out" | "unfinished" | "down" | "busy" }
  | { state: "ready"; profile: Profile & { account_id: string } };

/** Who is asking, read once per page load on the server so a signed-in screen
 * never flashes a sign-in page first. */
export const member = cache(async (): Promise<Member> => {
  const token = (await cookies()).get(cookie("session_token"))?.value;
  if (!token) return { state: "out" };
  try {
    const [account, profile] = await Promise.all([
      gateway("account", "GET", undefined, token),
      gateway("profile", "GET", undefined, token),
    ]);
    // Too many requests this minute: nothing is wrong, it only has to wait.
    if (account.status === 429 || profile.status === 429)
      return { state: "busy" };
    if (account.status === 401) return { state: "unfinished" };
    if (!account.ok || (!profile.ok && ![403, 404].includes(profile.status)))
      return { state: "down" };
    const { account: a } = await account.json();
    const p: Profile = profile.ok ? (await profile.json()).profile : {};
    return a?.id && a.campus_id && a.guidelines_accepted && complete(p)
      ? { state: "ready", profile: { ...p, account_id: a.id } }
      : { state: "unfinished" };
  } catch {
    return { state: "down" };
  }
});
export async function language(): Promise<Language> {
  const lang = (await cookies()).get("language")?.value;
  return lang === "id" || lang === "ms" ? lang : "en";
}
