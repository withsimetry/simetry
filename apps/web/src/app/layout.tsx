import type { Metadata } from "next";
import { BrokenWords } from "@/components/broken";
import { language } from "@/lib/member";
import { words } from "@/lib/words";
import "./globals.css";
export const metadata: Metadata = {
  title: "Simetry",
  robots: { index: false, follow: false },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await language();
  const t = words[lang];
  return (
    <html lang={lang}>
      <body className="bg-white text-foreground font-sans antialiased">
        <BrokenWords
          value={{
            crashTitle: t.crashTitle,
            crashBody: t.crashBody,
            loadFailedTitle: t.loadFailedTitle,
            waitNotice: t.waitNotice,
            serverError: t.serverError,
            notFoundTitle: t.notFoundTitle,
            notFoundBody: t.notFoundBody,
            goHome: t.goHome,
            tryAgain: t.tryAgain,
          }}
        >
          {children}
        </BrokenWords>
      </body>
    </html>
  );
}
