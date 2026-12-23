import type { ReactNode } from "react";
import { localePath } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { getDictionary, getLocale } from "@/i18n/server";
import { type OperatorField, operator } from "../_content/operator";

const linkLook =
  "text-foreground underline decoration-[rgb(var(--scrim-rgb)/30%)] underline-offset-4 hover:decoration-foreground";

export const card =
  "rounded-[32px] bg-surface shadow-[var(--glass-shadow)] max-[767px]:rounded-3xl";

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

/** A company detail, or a marked gap while it has not been filled in. */
export async function Fill({ field }: { field: OperatorField }) {
  const value = operator[field];
  if (!value) {
    const { documents } = await getDictionary();
    return (
      <mark className="rounded-md border border-dashed border-accent bg-accent-soft px-1.5 text-[0.9em] text-accent-deep">
        [{fill(documents.toFill, { label: documents.operator[field] })}]
      </mark>
    );
  }
  if (value.includes("@")) return <A href={`mailto:${value}`}>{value}</A>;
  return value;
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
    <section
      id={id}
      className="scroll-mt-8 border-t border-border pt-10 first:border-t-0 first:pt-0 max-[767px]:pt-8"
    >
      <h2 className="mb-5 text-[28px] leading-[1.15] max-[767px]:text-[23px]">
        {title}
      </h2>
      <div className="grid gap-4 text-foreground-secondary">{children}</div>
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="max-[767px]:text-base">{children}</p>;
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-3 text-[19px] leading-snug text-foreground">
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
      className={`m-0 grid gap-2.5 pl-5 text-[18px] leading-normal tracking-[-0.015em] marker:text-foreground-muted max-[767px]:text-base ${ordered ? "list-decimal" : "list-disc"}`}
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
    <div className="rounded-2xl bg-accent-soft px-5 py-4 text-base leading-normal text-foreground">
      {children}
    </div>
  );
}

/** The few points a reader should not miss, above the full text. */
export function Highlights({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) {
  return (
    <ul className="m-0 grid list-none grid-cols-3 gap-4 p-0 max-[991px]:grid-cols-2 max-[767px]:grid-cols-1">
      {items.map(({ title, body }) => (
        <li key={title} className={`${card} p-6`}>
          <p className="mb-2 text-foreground">{title}</p>
          <p className="text-base text-foreground-secondary">{body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Questions that open one at a time or together. */
export function Questions({
  items,
}: {
  items: { id?: string; question: string; answer: ReactNode }[];
}) {
  return (
    <div className="grid gap-2.5">
      {items.map(({ id, question, answer }) => (
        <details
          key={question}
          id={id}
          className="group scroll-mt-8 rounded-2xl border border-border bg-surface"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[inherit] px-5 py-4 text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
            {question}
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-muted transition-transform duration-[250ms] ease-[var(--ease-roll)] group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="grid gap-3 px-5 pb-5 text-base [&_ol]:text-base [&_p]:text-base [&_ul]:text-base">
            {answer}
          </div>
        </details>
      ))}
    </div>
  );
}
