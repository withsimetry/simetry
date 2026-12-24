import type { ReactNode } from "react";
import { localePath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

const linkLook =
  "text-foreground underline decoration-[rgb(var(--scrim-rgb)/30%)] underline-offset-4 hover:decoration-foreground";

export const card = "rounded-[20px] border border-border bg-surface";

/** A link; addresses on this site keep the reader's language. */
export async function A({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  // `/en/…` asks for the English page on purpose.
  const local = href.startsWith("/") && !href.startsWith("/en/");
  return (
    <a
      className={linkLook}
      href={local ? localePath(await getLocale(), href) : href}
    >
      {children}
    </a>
  );
}

/** A contact address as a link. */
export function Mail({ address }: { address: string }) {
  return <A href={`mailto:${address}`}>{address}</A>;
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="mb-4 text-[26px] leading-[1.15] max-[767px]:text-[22px]">
        {title}
      </h2>
      <div className="grid gap-4 text-foreground-secondary">{children}</div>
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-[1.65]">{children}</p>;
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-3 text-[18px] leading-snug text-foreground">
      {children}
    </h3>
  );
}

export function List({
  items,
  ordered = false,
}: {
  items: ReactNode[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`m-0 grid gap-2 pl-5 text-base leading-[1.65] tracking-[-0.015em] marker:text-foreground-muted ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {items.map((item, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: Static copy that never reorders.
        <li key={index} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}

/** A table from 768px; below it each row becomes a small labelled block. */
export function Table({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <table className="w-full border-collapse text-left text-base leading-normal max-[767px]:block">
      <thead className="max-[767px]:sr-only">
        <tr>
          {columns.map((column) => (
            <th
              key={column}
              scope="col"
              className="border-b border-divider py-2 pr-5 text-sm font-medium text-foreground-muted last:pr-0"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-[767px]:block">
        {rows.map((row, rowIndex) => (
          <tr
            // biome-ignore lint/suspicious/noArrayIndexKey: Static copy that never reorders.
            key={rowIndex}
            className="border-b border-border last:border-b-0 max-[767px]:block max-[767px]:py-3"
          >
            {row.map((cell, index) => (
              <td
                key={columns[index]}
                data-label={columns[index]}
                className={`py-3.5 pr-5 align-top last:pr-0 max-[767px]:block max-[767px]:py-1 max-[767px]:pr-0 ${
                  index === 0
                    ? "w-[24%] text-foreground max-[767px]:w-auto"
                    : columns.length > 2
                      ? "max-[767px]:before:block max-[767px]:before:text-[13px] max-[767px]:before:text-foreground-muted max-[767px]:before:content-[attr(data-label)]"
                      : ""
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="text-base leading-[1.65] text-foreground">{children}</div>
  );
}

/** The few points a reader should not miss, above the full text. */
export function Highlights({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) {
  return (
    <List
      items={items.map(({ title, body }) => (
        <>
          <span className="text-foreground">{title}.</span>{" "}
          <span className="text-foreground-secondary">{body}</span>
        </>
      ))}
    />
  );
}

/** Questions, each with its answer under it. */
export function Questions({
  items,
}: {
  items: { id?: string; question: string; answer: ReactNode }[];
}) {
  return (
    <div className="mt-2 grid gap-7">
      {items.map(({ id, question, answer }) => (
        <div key={question} id={id} className="grid scroll-mt-8 gap-2">
          <h3 className="m-0 text-[18px] leading-snug text-foreground">
            {question}
          </h3>
          <div className="grid gap-3">{answer}</div>
        </div>
      ))}
    </div>
  );
}
