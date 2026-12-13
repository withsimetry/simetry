import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createElement, type ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { DocumentContents } from "./_components/document-contents";
import documents from "./content.json";
import "./document.css";

type DocumentName = keyof typeof documents;
type TextNode =
  | string
  | { tag: string; id?: string; href?: string; children: TextNode[] };
type TagClassResolver = (tag: string, index: number) => string | undefined;

const linkClass =
  "text-foreground underline underline-offset-[calc(4*var(--page-unit))]";

function isDocument(value: string): value is DocumentName {
  return Object.hasOwn(documents, value);
}

// These pages are only reached through plain <a> links, never a client-side
// navigation, so there is no shared shell to keep instant.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(documents).map((document) => ({ document }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[document]">): Promise<Metadata> {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  return { title: `${documents[document].heading}: Simetry` };
}

function renderText(
  node: TextNode,
  index: number,
  classNameFor?: TagClassResolver,
): ReactNode {
  if (typeof node === "string") return node;
  return createElement(
    node.tag,
    {
      key: index,
      id: node.id,
      href: node.href,
      className: classNameFor?.(node.tag, index),
    },
    ...node.children.map((child, childIndex) =>
      renderText(child, childIndex, classNameFor),
    ),
  );
}

export default async function DocumentPage({
  params,
}: PageProps<"/[document]">) {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  const data = documents[document];
  const isSupport = document === "support";
  const hasYears = "years" in data;

  // The intro's own paragraph(s) read bigger on the support page and on
  // the first paragraph of a doc that's followed by a release timeline;
  // everywhere else a paragraph just inherits the page's body size.
  const introTagClass: TagClassResolver = (tag, index) => {
    if (tag === "a") return linkClass;
    if (tag === "p") {
      return isSupport || (hasYears && index === 0)
        ? "text-[calc(18*var(--page-unit))] tracking-[-0.015em]"
        : "text-inherit tracking-normal";
    }
  };
  const articleTagClass: TagClassResolver = (tag, index) => {
    if (tag === "a") return linkClass;
    if (tag === "h2") {
      return `text-[calc(26*var(--page-unit))] leading-[1.12] tracking-[-0.02em] text-wrap scroll-mt-[calc(40*var(--page-unit))] mb-[calc(19.5*var(--page-unit))]${
        index > 0 ? " mt-[calc(64*var(--page-unit))]" : ""
      }`;
    }
    if (tag === "p") {
      return `text-[calc(18*var(--page-unit))] text-foreground-secondary${
        index > 0 ? " mt-[calc(18*var(--page-unit))]" : ""
      }`;
    }
  };
  const releaseBodyTagClass: TagClassResolver = (tag) => {
    if (tag === "a") return linkClass;
    if (tag === "p") return "text-inherit tracking-normal";
  };

  return (
    <div className="subpage text-[calc(16*var(--page-unit))] leading-[1.5]">
      <header className="pt-[var(--page-header-top)] px-[var(--page-gutter)]">
        <a
          className="grid w-[calc(84*var(--page-unit))] h-[calc(36*var(--page-unit))] items-center"
          href="/"
          aria-label="Simetry, home"
        >
          <span className="brand-wordmark text-[calc(26*var(--page-unit))]">
            Simetry
          </span>
        </a>
      </header>
      <main className="mx-auto grid max-w-[var(--page-width)] gap-[calc(56*var(--page-unit))] pt-[var(--page-top)] px-[var(--page-gutter)] pb-[var(--page-bottom)]">
        <div
          className={`grid max-w-[calc(768*var(--page-unit))] justify-items-start ${
            isSupport
              ? "gap-[calc(24*var(--page-unit))]"
              : "gap-[calc(12*var(--page-unit))]"
          }`}
        >
          <a
            className={`inline-flex items-center gap-[calc(8*var(--page-unit))] rounded-full border border-[rgb(var(--scrim-rgb)/10%)] bg-surface pt-[calc(8*var(--page-unit))] pr-[calc(16*var(--page-unit))] pb-[calc(8*var(--page-unit))] pl-[calc(12*var(--page-unit))] transition-shadow duration-[250ms] ease-[var(--page-ease)] hover:shadow-[var(--glass-shadow)] ${
              isSupport
                ? "mb-[calc(8*var(--page-unit))]"
                : "mb-[calc(20*var(--page-unit))]"
            }`}
            href="/"
          >
            <svg
              className="h-[calc(20*var(--page-unit))] w-[calc(20*var(--page-unit))] shrink-0"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 10H4m0 0 5-5m-5 5 5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to the home page
          </a>
          <h1
            className={`text-[var(--page-title)] leading-[1.12] tracking-[-0.03em] ${
              isSupport
                ? "mb-0"
                : "mb-[calc(8*var(--page-unit))] md:mb-[calc(10*var(--page-unit))]"
            }`}
          >
            {data.heading}
          </h1>
          {data.intro.map((node, index) =>
            renderText(node, index, introTagClass),
          )}
        </div>
        {"cards" in data ? (
          <ul className="m-0 grid grid-cols-1 gap-[calc(32*var(--page-unit))] p-0 list-none md:grid-cols-2">
            {data.cards.map((card) => (
              <li
                key={card.title}
                className="grid content-between justify-items-start gap-[calc(32*var(--page-unit))] rounded-[calc(32*var(--page-unit))] border border-[rgb(var(--scrim-rgb)/10%)] bg-surface p-[var(--page-card-padding)]"
              >
                <div>
                  <h2 className="mb-[calc(12*var(--page-unit))]">
                    {card.title}
                  </h2>
                  {renderText(card.body, 0, (tag) =>
                    tag === "p"
                      ? "text-[calc(18*var(--page-unit))] text-foreground-secondary"
                      : tag === "a"
                        ? linkClass
                        : undefined,
                  )}
                </div>
                <a
                  href={card.href}
                  className="text-[calc(18*var(--page-unit))] tracking-[-0.015em] hover:underline hover:underline-offset-[calc(4*var(--page-unit))]"
                >
                  {card.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid items-start gap-[calc(40*var(--page-unit))] md:[grid-template-columns:calc(220*var(--page-unit))_minmax(0,calc(640*var(--page-unit)))] md:gap-[calc(64*var(--page-unit))]">
            <DocumentContents links={data.contents} />
            <article>
              {"article" in data ? (
                data.article.map((node, index) =>
                  renderText(node, index, articleTagClass),
                )
              ) : (
                <>
                  {data.years.map((year, yearIndex) => (
                    <section
                      key={year.id}
                      className={`release-year${yearIndex > 0 ? " mt-[calc(64*var(--page-unit))]" : ""}`}
                    >
                      <h2
                        id={year.id}
                        className="text-[calc(26*var(--page-unit))] leading-[1.12] tracking-[-0.02em] text-wrap scroll-mt-[calc(40*var(--page-unit))] mb-[calc(19.5*var(--page-unit))]"
                      >
                        {year.heading}
                      </h2>
                      {year.entries.map((entry, index) => (
                        <details
                          key={entry.id}
                          id={entry.id}
                          open={year === data.years[0] && index === 0}
                          className={`group rounded-[calc(20*var(--page-unit))] border border-[rgb(var(--scrim-rgb)/10%)] bg-surface ${
                            index > 0 ? "mt-[calc(12*var(--page-unit))]" : ""
                          }`}
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-[calc(16*var(--page-unit))] rounded-[inherit] p-[calc(16*var(--page-unit))] pl-[var(--release-inset)] marker:hidden [&::-webkit-details-marker]:hidden">
                            <span className="grid gap-[calc(4*var(--page-unit))]">
                              <span className="flex flex-wrap items-center gap-y-[calc(3.5*var(--page-unit))] gap-x-[calc(7*var(--page-unit))] text-[calc(14*var(--page-unit))] text-foreground-secondary">
                                {entry.metadata}
                                {entry.channel && (
                                  <span className="rounded-[99px] border border-[rgb(var(--scrim-rgb)/10%)] px-[calc(8*var(--page-unit))]">
                                    {entry.channel}
                                  </span>
                                )}
                              </span>
                              <span className="text-[calc(18*var(--page-unit))] tracking-[-0.015em]">
                                {entry.title}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="grid h-[calc(32*var(--page-unit))] w-[calc(32*var(--page-unit))] shrink-0 place-items-center rounded-full bg-surface-muted rotate-180 transition-[transform,background-color] duration-[600ms,250ms] ease-[var(--release-ease),var(--page-ease)] group-hover:bg-accent-soft group-open:rotate-0"
                            >
                              <svg
                                className="w-1/2"
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="m4 10 4-4 4 4"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </summary>
                          <div className="px-[var(--release-inset)] pb-[var(--release-inset)] [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-[calc(4*var(--page-unit))] [&_p]:text-inherit [&_p]:tracking-normal">
                            {entry.body.map((node, index) =>
                              renderText(node, index, releaseBodyTagClass),
                            )}
                          </div>
                        </details>
                      ))}
                    </section>
                  ))}
                  {renderText(data.end, 0, (tag) => {
                    if (tag === "a") return linkClass;
                    if (tag === "p") {
                      return "mt-[calc(56*var(--page-unit))] text-[calc(18*var(--page-unit))] text-foreground-secondary";
                    }
                  })}
                </>
              )}
            </article>
          </div>
        )}
      </main>
      <div
        className="document-footer pt-[var(--page-top)] px-[var(--page-gutter)] pb-[var(--page-bottom)]"
        style={{
          background:
            "linear-gradient(var(--color-canvas) 0%, var(--color-accent-soft) 24%, var(--color-accent) 62%, var(--color-accent-deep) 88%)",
        }}
      >
        <SiteFooter />
      </div>
    </div>
  );
}
