import type { Metadata } from "next";
import { I18nProvider } from "@/i18n/client";
import { locales, regionTags } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import "lenis/dist/lenis.css";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    // Search engines need full addresses for the other languages.
    metadataBase: new URL(process.env.SITE_URL ?? "https://simetry.app"),
    title: meta.title,
    description: meta.description,
    openGraph: {
      siteName: "Simetry",
      type: "website",
      locale: regionTags[await getLocale()].replace("-", "_"),
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className="m-0 bg-canvas font-sans text-[16px] font-medium text-foreground">
        <I18nProvider locale={locale} t={await getDictionary()}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
