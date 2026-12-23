import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/common/json-ld";
import { DocumentHeader } from "@/components/layout/document-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/page-metadata";
import { documentData } from "@/lib/structured-data";
import { card } from "./_components/blocks";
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
  const hasContents = contents.length > 0;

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
      <main className="mx-auto max-w-[calc(1280px+2*var(--gutter))] px-[var(--gutter)] pt-[var(--section-space)] pb-[var(--section-space)] max-[767px]:pt-10">
        <div className="max-w-3xl">
          <h1 className="m-0 text-[length:var(--headline)] leading-[1.08] tracking-[-0.03em] max-[767px]:text-[34px]">
            {title}
          </h1>
          <p className="mt-5 text-[20px] text-foreground-secondary max-[767px]:text-[18px]">
            {lead}
          </p>
          <p className="mt-4 text-sm text-foreground-muted">{status}</p>
        </div>
        {top && <div className="mt-12 max-[767px]:mt-8">{top}</div>}
        {hasContents ? (
          <div className="mt-12 grid grid-cols-[220px_minmax(0,1fr)] items-start gap-12 max-[991px]:grid-cols-1 max-[991px]:gap-4 max-[767px]:mt-6">
            <DocumentContents links={contents} />
            <article
              className={`${card} grid gap-10 p-12 max-[767px]:gap-8 max-[767px]:p-6`}
            >
              {body}
            </article>
          </div>
        ) : (
          <div className="mt-12 max-[767px]:mt-8">{body}</div>
        )}
      </main>
      <div className="px-[var(--gutter)] pb-12">
        <SiteFooter />
      </div>
    </>
  );
}
