import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/common/json-ld";
import { DocumentHeader } from "@/components/layout/document-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/page-metadata";
import { documentData } from "@/lib/structured-data";
import { DocumentContents } from "./_components/document-contents";
import { documents } from "./_content";
import { type DocumentName, documentNames } from "./_content/names";

function isDocument(value: string): value is DocumentName {
  return documentNames.includes(value as DocumentName);
}

// These pages are only reached through plain <a> links, never a client-side
// navigation, so there is no shared shell to keep instant.
export const instant = false;

export function generateStaticParams() {
  return documentNames.map((document) => ({ document }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[document]">): Promise<Metadata> {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  const locale = await getLocale();
  const { title, description } = documents[locale][document];
  const { meta } = await getDictionary();
  return pageMetadata({
    locale,
    path: `/${document}`,
    title: `${title}: Simetry`,
    description,
    imageAlt: meta.shareImageAlt,
  });
}

export default async function Page({
  params,
}: PageProps<"/[lang]/[document]">) {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  const locale = await getLocale();
  const { documents: words } = await getDictionary();
  const { title, description, lead, status, top, contents, body } =
    documents[locale][document];
  return (
    <>
      <JsonLd
        data={documentData({
          locale,
          path: `/${document}`,
          title,
          description,
          crumb: words.pages[document],
        })}
      />
      <DocumentHeader locale={locale} current={document} />
      <main className="mx-auto max-w-5xl px-[var(--gutter)] pt-16 pb-28 max-[767px]:pt-10 max-[767px]:pb-20">
        <a
          href={localePath(locale, "/")}
          className="inline-flex min-h-10 items-center gap-2.5 rounded-full bg-surface px-4 text-base [border:var(--glass-line)]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {words.back}
        </a>
        <div className="mt-8 grid max-w-xl gap-3 text-foreground-secondary">
          <h1 className="m-0 mb-1 text-[40px] leading-[1.1] tracking-[-0.03em] text-foreground max-[767px]:text-[32px]">
            {title}
          </h1>
          <p className="text-base">{lead}</p>
          <p className="text-base">{status}</p>
        </div>
        <div className="mt-14 grid grid-cols-[220px_minmax(0,1fr)] items-start gap-16 max-[991px]:grid-cols-1 max-[991px]:gap-12">
          <DocumentContents links={contents} />
          <article className="grid min-w-0 max-w-[640px] gap-14">
            {top}
            {body}
          </article>
        </div>
      </main>
      <div className="mx-auto max-w-5xl px-[var(--gutter)] pb-12">
        <SiteFooter />
      </div>
    </>
  );
}
