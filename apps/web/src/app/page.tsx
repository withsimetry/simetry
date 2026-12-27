import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { Entry } from "@/components/entry";
import { cookie } from "@/lib/gateway";
import { language, member } from "@/lib/member";
import { providers } from "@/lib/providers";
import { home, safeNext } from "@/lib/routes";
import { words } from "@/lib/words";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [query, jar] = await Promise.all([searchParams, cookies()]);
  const next = safeNext(query.next);
  // Someone back from a provider still has a step to finish here.
  if (!query.oauth) {
    const who = await member();
    if (who.state === "ready") redirect(next ?? home(who.profile.visible));
  }
  const origin = process.env.SIMETRY_WEB_ORIGIN;
  const canonical =
    origin && new URL(origin).host === (await headers()).get("host");
  const lang = await language();
  return (
    <Entry
      initial={lang}
      words={words[lang]}
      signedIn={jar.has(cookie("session_token"))}
      providers={canonical ? providers() : []}
      next={next}
    />
  );
}
