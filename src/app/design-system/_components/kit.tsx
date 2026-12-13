"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** A numbered page section, styled like the landing page's step labels. */
export function Section({
  id,
  index,
  title,
  description,
  children,
  className,
}: {
  id: string;
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-28 py-[var(--section-space)]", className)}
    >
      <header className="mb-10 flex max-w-3xl flex-col gap-4 md:mb-14">
        <span className="flex items-center gap-3 text-sm text-foreground-secondary">
          <span className="grid size-[30px] place-items-center rounded-full bg-surface-muted font-mono text-[14px] tracking-[-0.04em] shadow-[var(--glass-shadow)]">
            {index}
          </span>
          {title}
        </span>
        <h2 className="text-wrap">{description}</h2>
      </header>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}

/** A component block: name, one line on when to use it, then the demo. */
export function Block({
  title,
  when,
  children,
  className,
  wide = false,
}: {
  title: string;
  when: string;
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <article
      className={cn(
        "flex min-w-0 flex-col gap-6 rounded-[32px] border border-surface bg-surface/70 p-6 shadow-[var(--glass-shadow)] backdrop-blur-[8px] md:p-8",
        wide && "lg:col-span-2",
        className,
      )}
    >
      <header className="flex flex-col gap-1.5">
        <h3 className="text-2xl leading-[1.12] tracking-[-0.02em]">{title}</h3>
        <p className="text-[15px] text-muted-foreground">{when}</p>
      </header>
      {children}
    </article>
  );
}

export function BlockGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-2">{children}</div>;
}

/** A small caption above a row of examples. */
export function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-normal text-foreground-muted uppercase">
      {children}
    </p>
  );
}

export function Row({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {children}
    </div>
  );
}

const defaultStates = [
  "default",
  "hover",
  "focus",
  "active",
  "disabled",
] as const;

/** Variant × state table. States are pinned with `data-preview`, so they
 * can be compared without hovering or tabbing. */
export function StateMatrix<RowKey extends string>({
  rows,
  states = defaultStates,
  render,
  className,
}: {
  rows: readonly RowKey[];
  states?: readonly string[];
  render: (row: RowKey, state: string) => React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("-mx-2 w-auto overflow-x-auto px-2", className)}>
      <table className="w-full border-separate border-spacing-x-3 border-spacing-y-3">
        <thead>
          <tr>
            <th />
            {states.map((state) => (
              <th
                key={state}
                scope="col"
                className="text-left font-mono text-xs font-normal tracking-normal text-foreground-muted"
              >
                {state}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              <th
                scope="row"
                className="pr-2 text-left font-mono text-xs font-normal tracking-normal text-foreground-muted"
              >
                {row}
              </th>
              {states.map((state) => (
                <td key={state}>{render(row, state)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Spread onto a component to pin a state without interaction. */
export function previewState(state: string) {
  if (state === "disabled") return { disabled: true };
  if (["hover", "focus", "active"].includes(state))
    return { "data-preview": state };
  return {};
}

// Resolves any CSS color to sRGB by painting one pixel, compositing
// translucent colors over the backdrop the way the browser would.
function toRgb(color: string, backdrop = "#fff") {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.fillStyle = backdrop;
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

function toHex(rgb: number[]) {
  return `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number[], b: number[]) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** A surface + its foreground, with the measured WCAG contrast ratio. */
export function ColorPair({
  name,
  background,
  foreground,
  use,
}: {
  name: string;
  background: string;
  foreground: string;
  use: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [info, setInfo] = React.useState<{ ratio: number; bg: string } | null>(
    null,
  );

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const style = getComputedStyle(element);
    const page = getComputedStyle(document.body).backgroundColor;
    const bg = toRgb(style.backgroundColor, page);
    if (!bg) return;
    const fg = toRgb(style.color, toHex(bg));
    if (fg) setInfo({ ratio: contrast(bg, fg), bg: toHex(bg) });
  }, []);

  const level = !info
    ? ""
    : info.ratio >= 7
      ? "AAA"
      : info.ratio >= 4.5
        ? "AA"
        : info.ratio >= 3
          ? "AA Large"
          : "Fail";

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl bg-surface shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%)] transition-[translate,box-shadow] duration-500 ease-[var(--ease-roll)] hover:-translate-y-1 hover:shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%),var(--glass-shadow)]">
      <div
        ref={ref}
        style={{
          backgroundColor: `var(--color-${background})`,
          color: `var(--color-${foreground})`,
        }}
        className="flex h-28 items-end justify-between p-4 shadow-[inset_0_-1px_0_rgb(var(--scrim-rgb)/8%)]"
      >
        <span className="text-[32px] leading-none tracking-[-0.03em] transition-[scale] duration-500 ease-[var(--ease-spring)] group-hover:scale-110">
          Aa
        </span>
        {info && (
          <span className="rounded-full border border-current/25 px-2 py-0.5 font-mono text-xs tracking-normal">
            {info.ratio.toFixed(2)} {level}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-0.5 p-4">
        <span className="text-[15px]">{name}</span>
        <span className="font-mono text-xs tracking-normal text-foreground-muted">
          {background} / {foreground}
        </span>
        <span className="text-[13px] text-muted-foreground">{use}</span>
      </div>
    </div>
  );
}

/** Do / Don't pair, with the rule as the caption. */
export function DoDont({
  rule,
  good,
  bad,
}: {
  rule: string;
  good: React.ReactNode;
  bad: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-lg tracking-[-0.01em]">{rule}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <figure className="m-0 flex flex-col gap-3 rounded-3xl bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%)]">
          <figcaption className="text-sm text-accent-deep">✓ Do</figcaption>
          <div className="flex min-h-24 flex-wrap items-center justify-center gap-3">
            {good}
          </div>
        </figure>
        <figure className="m-0 flex flex-col gap-3 rounded-3xl bg-surface p-5 shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%)]">
          <figcaption className="text-sm text-destructive">✕ Don’t</figcaption>
          <div className="flex min-h-24 flex-wrap items-center justify-center gap-3 opacity-90">
            {bad}
          </div>
        </figure>
      </div>
    </div>
  );
}
