"use client";

import { ArrowLeftIcon, HeartIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Badge, BadgeDot } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Actions } from "./actions";
import { Display } from "./display";
import { Feedback } from "./feedback";
import { Foundations } from "./foundations";
import { Inputs } from "./inputs";
import { Overlays } from "./overlays";
import { Recipes } from "./recipes";

const sections = [
  ["foundations", "Foundations"],
  ["actions", "Actions"],
  ["inputs", "Inputs"],
  ["display", "Display"],
  ["feedback", "Feedback"],
  ["overlays", "Overlays"],
  ["recipes", "Recipes"],
] as const;

/** Glass pill nav whose highlight glides to the section in view — the same
 * gesture as the landing page header. */
function SectionNav() {
  const [active, setActive] = useState<string>(sections[0][0]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const [id] of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !link) return;
    setPill({ left: link.offsetLeft, width: link.offsetWidth });
    list.scrollTo({
      left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label="Design system sections"
      className="pointer-events-auto mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-1 rounded-full border border-surface bg-surface-glass p-1.5 shadow-[var(--glass-shadow)] backdrop-blur-[20px] backdrop-saturate-[1.8]"
    >
      <Link
        href="/"
        aria-label="Back to the landing page"
        className="grid size-9 shrink-0 place-items-center rounded-full text-foreground transition-[background-color,scale] duration-300 ease-[var(--ease-spring)] hover:bg-muted active:scale-90 [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:-translate-x-0.5"
      >
        <ArrowLeftIcon />
      </Link>
      <div
        ref={listRef}
        className="relative flex overflow-x-auto [scrollbar-width:none]"
      >
        {pill && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 rounded-full bg-primary shadow-[var(--dark-shadow)] transition-[left,width] duration-700 ease-[var(--ease-roll)]"
            style={{ left: pill.left, width: pill.width }}
          />
        )}
        {sections.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            data-id={id}
            aria-current={active === id ? "true" : undefined}
            className={cn(
              "relative h-9 shrink-0 rounded-full px-4 text-sm leading-9 whitespace-nowrap transition-colors duration-500",
              active === id
                ? "text-primary-foreground"
                : "text-foreground-secondary hover:text-foreground",
            )}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

const heroChips = [
  ["30 components", "glass"],
  ["Base UI + shadcn", "glass"],
  ["Motion on every state", "rose"],
] as const;

function Hero() {
  return (
    <header className="relative isolate flex flex-col items-center gap-8 px-[var(--gutter)] pt-24 pb-16 text-center md:pt-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-24 -z-1 mx-auto h-[560px] max-w-[1100px] bg-[radial-gradient(50%_50%_at_50%_40%,rgb(var(--glow-rgb)/38%),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/2 -z-1 size-[520px] -translate-x-1/2 rounded-full border border-accent/15 motion-safe:animate-[spin_60s_linear_infinite] [mask-image:linear-gradient(transparent,black_30%,black_70%,transparent)]"
      >
        <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-accent shadow-[0_0_16px_rgb(var(--accent-rgb)/70%)]" />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {heroChips.map(([label, variant], index) => (
          <Badge
            key={label}
            variant={variant}
            className="animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            {variant === "rose" && <BadgeDot />}
            {label}
          </Badge>
        ))}
      </div>
      <h1 className="max-w-[900px] animate-in fill-mode-both text-[clamp(48px,8vw,84px)] leading-[1.05] tracking-[-0.04em] text-balance fade-in-0 slide-in-from-bottom-4 delay-200 duration-1000">
        The Simetry{" "}
        <span className="relative inline-block text-accent">
          design system
          <HeartIcon
            aria-hidden="true"
            className="absolute -top-3 -right-7 size-7 rotate-12 fill-accent-soft text-accent motion-safe:animate-float"
          />
        </span>
      </h1>
      <p className="max-w-[560px] animate-in fill-mode-both text-muted-foreground fade-in-0 slide-in-from-bottom-4 delay-300 duration-1000">
        Cool neutral surfaces, blue actions and motion that rolls instead of
        snaps. Every piece on this page is the real component — hover it, press
        it, break it.
      </p>
    </header>
  );
}

export function DesignSystemShell() {
  return (
    <TooltipProvider delay={250}>
      <Toaster>
        <div className="relative overflow-x-clip">
          <div className="pointer-events-none fixed inset-x-0 top-4 z-40">
            <SectionNav />
          </div>
          <Hero />
          <main className="mx-auto max-w-[1280px] px-[var(--gutter)]">
            <Foundations />
            <Actions />
            <Inputs />
            <Display />
            <Feedback />
            <Overlays />
            <Recipes />
          </main>
          <footer className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-border px-[var(--gutter)] py-10 text-sm text-muted-foreground">
            <span>Simetry · design system</span>
            <Link
              href="/"
              className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Back to the landing page
            </Link>
          </footer>
        </div>
      </Toaster>
    </TooltipProvider>
  );
}
