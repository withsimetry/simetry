import { cookies, headers } from "next/headers";
import { Entry } from "@/components/entry";
import { cookie } from "@/lib/gateway";
import { providers } from "@/lib/providers";
export default async function Page() {
  const jar = await cookies();
  const origin = process.env.SIMETRY_WEB_ORIGIN;
  const canonical =
    origin && new URL(origin).host === (await headers()).get("host");
  const lang = jar.get("language")?.value;
  return (
    <Entry
      initial={lang === "id" || lang === "ms" ? lang : "en"}
      signedIn={jar.has(cookie("session_token"))}
      providers={canonical ? providers() : []}
    />
  );
}
