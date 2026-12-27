import type { Metadata } from "next";
import { cookies } from "next/headers";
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
  const lang = (await cookies()).get("language")?.value;
  return (
    <html lang={lang === "id" || lang === "ms" ? lang : "en"}>
      <body className="bg-white text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
