import type { Metadata } from "next";
import { headers } from "next/headers";
import { preload } from "react-dom";
import { DocumentHeader } from "@/components/layout/document-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { I18nProvider } from "@/i18n/client";
import {
  defaultLocale,
  isLocale,
  languageHeader,
  localePath,
} from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { actionClass } from "@/lib/action-class";
import "./globals.css";

// For any address that is not a page, with a real 404. It is rendered for each
// visit, to speak the language the proxy found.
export const instant = false;

async function language() {
  const value = (await headers()).get(languageHeader) ?? undefined;
  return isLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const { notFound } = dictionaries[await language()];
  return { title: `${notFound.title}: Simetry`, robots: { index: false } };
}

export default async function GlobalNotFound() {
  const locale = await language();
  const t = dictionaries[locale];
  preload("/good-times/general-sans-medium.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  return (
    <html lang={locale}>
      <body className="m-0 bg-canvas font-sans text-[16px] font-medium text-foreground">
        <I18nProvider locale={locale} t={t}>
          <div className="flex min-h-svh flex-col">
            <DocumentHeader locale={locale} />
            <main className="grid flex-1 place-content-center justify-items-center px-[var(--gutter)] py-[var(--section-space)] text-center">
              <h1 className="m-0 text-[length:var(--headline)] leading-[1.08] tracking-[-0.03em] text-balance max-[767px]:text-[34px]">
                {t.notFound.title}
              </h1>
              <p className="mt-5 mb-8 max-w-md text-balance text-[20px] text-foreground-secondary max-[767px]:text-[18px]">
                {t.notFound.body}
              </p>
              <a className={actionClass()} href={localePath(locale, "/")}>
                {t.notFound.home}
              </a>
            </main>
            <div className="px-[var(--gutter)] pb-12">
              <SiteFooter />
            </div>
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
