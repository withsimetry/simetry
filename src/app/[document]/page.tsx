import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createElement, type ReactNode } from "react";
import { Footer } from "../sections";
import documents from "./content.json";

type DocumentName = keyof typeof documents;
type TextNode =
  | string
  | { tag: string; id?: string; href?: string; children: TextNode[] };

function isDocument(value: string): value is DocumentName {
  return Object.hasOwn(documents, value);
}

export function generateStaticParams() {
  return Object.keys(documents).map((document) => ({ document }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[document]">): Promise<Metadata> {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  return { title: `${documents[document].heading}: Good Times` };
}

function renderText(node: TextNode, index: number): ReactNode {
  if (typeof node === "string") return node;
  return createElement(
    node.tag,
    { key: index, id: node.id, href: node.href },
    ...node.children.map(renderText),
  );
}

export default async function DocumentPage({
  params,
}: PageProps<"/[document]">) {
  const { document } = await params;
  if (!isDocument(document)) notFound();
  const data = documents[document];
  return (
    <>
      <header className="page-header">
        <a
          className="logo grid h-9 w-21 items-center"
          href="/"
          aria-label="Good Times, home"
        >
          {/* biome-ignore lint/performance/noImgElement: This logo is a local SVG. */}
          <img src="/good-times/logo.svg" alt="" width="84" height="36" />
        </a>
      </header>
      <main className="document mx-auto grid max-w-7xl">
        <div
          className={
            document === "support"
              ? "document-head support-head grid max-w-3xl justify-items-start"
              : "document-head grid max-w-3xl justify-items-start"
          }
        >
          <a className="back-home flex items-center gap-2.5" href="/">
            <span aria-hidden="true">←</span>Back to the home page
          </a>
          <h1>{data.heading}</h1>
          {data.intro.map(renderText)}
        </div>
        {"cards" in data ? (
          <ul className="support-grid m-0 grid list-none p-0">
            {data.cards.map((card) => (
              <li key={card.title}>
                <div>
                  <h2>{card.title}</h2>
                  {renderText(card.body, 0)}
                </div>
                <a href={card.href} className="support-link">
                  {card.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="document-columns grid items-start">
            <aside>
              <p>On this page</p>
              <nav aria-label="On this page">
                {data.contents.map(([href, title]) => (
                  <a key={href} href={href}>
                    {title}
                  </a>
                ))}
              </nav>
            </aside>
            <article className="document-article">
              {"article" in data ? (
                data.article.map(renderText)
              ) : (
                <>
                  {data.years.map((year) => (
                    <section key={year.id} className="release-year">
                      <h2 id={year.id}>{year.heading}</h2>
                      {year.entries.map((entry, index) => (
                        <details
                          name={year.id}
                          key={entry.id}
                          id={entry.id}
                          open={year === data.years[0] && index === 0}
                        >
                          <summary>
                            <span className="release-meta">
                              {entry.metadata}
                              {entry.channel && <span>{entry.channel}</span>}
                            </span>
                            <span className="release-title">{entry.title}</span>
                          </summary>
                          <div className="release-body">
                            {entry.body.map(renderText)}
                          </div>
                        </details>
                      ))}
                    </section>
                  ))}
                  {renderText(data.end, 0)}
                </>
              )}
            </article>
          </div>
        )}
      </main>
      <div className="document-footer bg-surface-dark">
        <Footer />
      </div>
    </>
  );
}
