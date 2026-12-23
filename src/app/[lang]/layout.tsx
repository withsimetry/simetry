import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { siteName, siteUrl } from "@/data/site";
import { I18nProvider } from "@/i18n/client";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import "lenis/dist/lenis.css";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#f8f9fb" };

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    // Search engines need full addresses for the other languages.
    metadataBase: new URL(siteUrl),
    applicationName: siteName,
    title: meta.title,
    description: meta.description,
    // Lets results show large pictures and full snippets.
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    // The code Google Search Console gives to prove the site is ours.
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  // The headline is the largest thing on screen, so its font comes first.
  preload("/good-times/general-sans-medium.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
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
