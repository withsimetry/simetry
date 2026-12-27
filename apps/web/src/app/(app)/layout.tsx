import { redirect } from "next/navigation";
import { Shell } from "@/components/app/shell";
import { Broken } from "@/components/broken";
import { language, member } from "@/lib/member";
import { words } from "@/lib/words";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [who, lang] = await Promise.all([member(), language()]);
  if (who.state === "down" || who.state === "busy")
    return <Broken reason={who.state} />;
  if (who.state !== "ready") redirect("/");
  return (
    <Shell profile={who.profile} lang={lang} words={words[lang]}>
      {children}
    </Shell>
  );
}
