"use client";

import { CheckIcon, CopyIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { Block, BlockGrid, Caption, ColorPair, Section } from "./kit";

const roles = [
  ["Page", "background", "foreground", "Canvas behind every section"],
  ["Card", "card", "card-foreground", "Feature cards, dialog, notifications"],
  ["Popover", "popover", "popover-foreground", "Menus, popovers, hover cards"],
  ["Primary", "primary", "primary-foreground", "The one main action"],
  ["Secondary", "secondary", "secondary-foreground", "Soft fills, chips"],
  ["Muted", "muted", "muted-foreground", "Quiet surfaces and hints"],
  ["Dark band", "surface-dark", "foreground-on-dark", "Status labels, footer"],
  ["Rose on canvas", "background", "accent", "Highlighted words, moments"],
  ["Destructive", "background", "destructive", "Errors and irreversible acts"],
] as const;

const palette = [
  {
    group: "Brand",
    swatches: [
      ["Plum", "action-primary", "#7E2253"],
      ["Rose", "accent", "#AB245D"],
      ["Pale rose", "accent-soft", "#F1C6D9"],
      ["Deep plum", "accent-deep", "#641C48"],
      ["Focus", "focus", "#AD2063"],
    ],
  },
  {
    group: "Surfaces",
    swatches: [
      ["Blush canvas", "canvas", "#FFF5F8"],
      ["Surface", "surface", "#FFFFFF"],
      ["Muted", "surface-muted", "#F7E6EF"],
      ["Dark", "surface-dark", "#3D1734"],
      ["Glass", "surface-glass", "white / 80%"],
    ],
  },
  {
    group: "Text & lines",
    swatches: [
      ["Ink", "foreground", "#2F192B"],
      ["Secondary", "foreground-secondary", "#604354"],
      ["Muted", "foreground-muted", "#745369"],
      ["Border", "border", "scrim / 12%"],
      ["Input", "input", "scrim / 16%"],
    ],
  },
] as const;

function Swatch({
  name,
  token,
  value,
}: {
  name: string;
  token: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(`var(--color-${token})`);
        setCopied(true);
        toast.add({
          title: "Copied to clipboard",
          description: `var(--color-${token})`,
          type: "success",
          timeout: 2200,
        });
        window.setTimeout(() => setCopied(false), 1600);
      }}
      className="group flex flex-col gap-3 rounded-3xl p-2 text-left transition-[background-color,scale] duration-300 ease-[var(--ease-spring)] hover:bg-surface active:scale-[0.97]"
    >
      <span
        className="relative block h-20 rounded-2xl shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%)] transition-[border-radius] duration-500 ease-[var(--ease-roll)] group-hover:rounded-[28px]"
        style={{ background: `var(--color-${token})` }}
      >
        <span className="absolute top-2 right-2 grid size-7 scale-75 place-items-center rounded-full bg-surface-glass text-foreground opacity-0 shadow-[var(--glass-shadow)] backdrop-blur-[8px] transition-[opacity,scale] duration-300 ease-[var(--ease-spring)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 [&_svg]:size-3.5">
          {copied ? <CheckIcon /> : <CopyIcon />}
        </span>
      </span>
      <span className="flex flex-col gap-0.5 px-1 pb-1">
        <span className="text-[15px]">{name}</span>
        <span className="font-mono text-xs tracking-normal text-foreground-muted">
          {token}
        </span>
        <span className="font-mono text-xs tracking-normal text-foreground-muted">
          {value}
        </span>
      </span>
    </button>
  );
}

const typeScale = [
  [
    "Hero",
    "84 / 1.1 / −0.04em",
    "Hero headline",
    "text-[clamp(44px,7vw,84px)] leading-[1.1] tracking-[-0.04em]",
    "Meet someone on your campus",
  ],
  [
    "Section",
    "60 / 1.08 / −0.03em",
    "Section headings",
    "text-[clamp(36px,5vw,60px)] leading-[1.08] tracking-[-0.03em]",
    "Dating that fits campus life",
  ],
  [
    "Card title",
    "32 / 1.12 / −0.03em",
    "Feature cards, steps",
    "text-[32px] leading-[1.12] tracking-[-0.03em]",
    "Campus-first discovery",
  ],
  [
    "Dialog title",
    "26 / 1.12 / −0.02em",
    "Dialogs, sheets, carousel",
    "text-[26px] leading-[1.12] tracking-[-0.02em]",
    "Still in the works",
  ],
  [
    "Body large",
    "18 / 27 / −0.015em",
    "Descriptive paragraphs",
    "text-[18px] leading-[27px] tracking-[-0.015em]",
    "Find fellow students with shared interests and familiar places.",
  ],
  [
    "Body",
    "16 / 24",
    "UI copy, inputs",
    "text-base leading-6",
    "Simetry is a dating app concept for university students.",
  ],
  [
    "Label",
    "15 / 20",
    "Labels, notifications",
    "text-[15px] leading-5",
    "You and Riley both like live music",
  ],
  [
    "Caption",
    "13 / 1.3",
    "Tooltips, badges",
    "text-[13px] leading-[1.3]",
    "Universitas Gadjah Mada · Indonesia",
  ],
  [
    "Step number",
    "Geist Mono 14 / 30",
    "Numbered steps",
    "font-mono text-[14px] leading-[30px] tracking-[-0.04em]",
    "01 02 03",
  ],
] as const;

const radii = [
  ["7px", "rounded-[7px]", "Checkbox, Kbd"],
  ["12px", "rounded-xl", "Small actions"],
  ["16px", "rounded-2xl", "Actions, inputs, OTP"],
  ["24px", "rounded-3xl", "Alerts, popovers, toasts"],
  ["32px", "rounded-[32px]", "Cards, dialogs, sheets"],
  ["Full", "rounded-full", "Chips, badges, tabs, switch"],
] as const;

const elevations = [
  ["Flat", "", "Canvas and section bands"],
  [
    "Hairline",
    "shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%)]",
    "Alerts, tiles, inputs",
  ],
  ["Glass", "shadow-[var(--glass-shadow)]", "Cards, secondary actions, tabs"],
  [
    "Plum",
    "bg-primary! shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/10%),var(--dark-shadow)]",
    "Primary actions",
  ],
  [
    "Floating",
    "shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/8%),0_24px_48px_-16px_rgb(var(--shadow-rgb)/28%)]",
    "Popovers, menus, sheets",
  ],
] as const;

const motion = [
  [
    "--ease-roll",
    "var(--ease-roll)",
    "250–700ms",
    "Default. Rolling labels, overlays, indicators",
  ],
  [
    "--ease-spring",
    "var(--ease-spring)",
    "300–500ms",
    "Things that land: checks, chips, thumbs",
  ],
  [
    "--ease-carousel",
    "var(--ease-carousel)",
    "1000ms",
    "Long glides: the date-idea carousel",
  ],
  ["linear", "linear", "1000ms", "Reference only — never for UI"],
] as const;

function MotionDemo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4">
        {motion.map(([token, easing, duration, use]) => (
          <div
            key={token}
            className="grid gap-2 sm:grid-cols-[180px_1fr] sm:items-center"
          >
            <div className="flex flex-col">
              <span className="font-mono text-sm tracking-normal">{token}</span>
              <span className="text-[13px] text-muted-foreground">
                {duration} · {use}
              </span>
            </div>
            <div className="relative h-10 rounded-full bg-muted shadow-[inset_0_1px_3px_rgb(var(--shadow-rgb)/10%)]">
              <span
                className="absolute top-1 size-8 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--color-accent-soft),var(--color-accent)_60%,var(--color-accent-deep))] shadow-[0_4px_10px_rgb(var(--shadow-rgb)/25%)]"
                style={{
                  left: playing ? "calc(100% - 2.25rem)" : "0.25rem",
                  transition: `left 1000ms ${easing}`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? (
            <RotateCcwIcon data-icon="inline-start" />
          ) : (
            <PlayIcon data-icon="inline-start" />
          )}
          {playing ? "Send them back" : "Play the curves"}
        </Button>
      </div>
    </div>
  );
}

export function Foundations() {
  return (
    <Section
      id="foundations"
      index="01"
      title="Foundations"
      description="Blush canvas, rose for moments, plum for actions."
    >
      <Block
        title="Color roles"
        when="Each surface with its foreground and the measured contrast. Pick roles, not hex values."
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {roles.map(([name, background, foreground, use]) => (
            <ColorPair
              key={name}
              name={name}
              background={background}
              foreground={foreground}
              use={use}
            />
          ))}
        </div>
      </Block>

      <Block title="Palette" when="Click a swatch to copy its CSS variable.">
        <div className="flex flex-col gap-6">
          {palette.map(({ group, swatches }) => (
            <div key={group} className="flex flex-col gap-2">
              <Caption>{group}</Caption>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {swatches.map(([name, token, value]) => (
                  <Swatch key={token} name={name} token={token} value={value} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block
        title="Typography"
        when="General Sans Medium throughout, set tight. Geist Mono only for numbered steps."
      >
        <div className="flex flex-col">
          {typeScale.map(([name, spec, use, className, sample]) => (
            <div
              key={name}
              className="group grid gap-3 border-t border-border py-5 first:border-t-0 first:pt-0 md:grid-cols-[200px_1fr] md:items-baseline md:gap-8"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-[15px]">{name}</span>
                <span className="font-mono text-xs tracking-normal text-muted-foreground">
                  {spec}
                </span>
                <span className="text-[13px] text-muted-foreground">{use}</span>
              </div>
              <span
                className={`min-w-0 text-pretty break-words transition-[translate] duration-500 ease-[var(--ease-roll)] group-hover:translate-x-1.5 ${className}`}
              >
                {sample}
              </span>
            </div>
          ))}
        </div>
        <p className="max-w-[640px] text-[18px] leading-[27px] text-muted-foreground">
          A shared society, a favourite café, or that lecture you both have on
          Tuesday. Simetry is designed to give students a{" "}
          <a
            href="#recipes"
            className="text-accent underline underline-offset-4"
          >
            natural reason
          </a>{" "}
          to say hello —{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[15px]">
            01
          </code>{" "}
          make it yours,{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[15px]">
            02
          </code>{" "}
          meet someone,{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[15px]">
            03
          </code>{" "}
          say hi.
        </p>
      </Block>

      <BlockGrid>
        <Block
          title="Radius"
          when="Bigger objects get rounder. Interactive pills stay full."
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {radii.map(([value, className, use]) => (
              <div key={value} className="flex flex-col gap-2">
                <div
                  className={`h-20 bg-[linear-gradient(135deg,var(--color-accent-soft),var(--color-surface-muted))] shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%)] ${className}`}
                />
                <span className="text-[15px]">{value}</span>
                <span className="text-[13px] text-muted-foreground">{use}</span>
              </div>
            ))}
          </div>
        </Block>
        <Block
          title="Elevation"
          when="Glass for most raised things. Shadows stay soft and warm."
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {elevations.map(([name, className, use]) => (
              <div key={name} className="flex flex-col gap-2">
                <div className={`h-20 rounded-2xl bg-surface ${className}`} />
                <span className="text-[15px]">{name}</span>
                <span className="text-[13px] text-muted-foreground">{use}</span>
              </div>
            ))}
          </div>
        </Block>
      </BlockGrid>

      <Block
        title="Motion"
        when="Movement eases out of the way. Every component honours prefers-reduced-motion."
      >
        <MotionDemo />
      </Block>
    </Section>
  );
}
