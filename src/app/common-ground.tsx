"use client";

import { Heart } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";

// Each pairing lists both people's interests top to bottom. Whatever sits
// in `shared` exists on both sides and travels into the overlap.
type Pairing = {
  name: string;
  photo: string;
  you: string[];
  them: string[];
  shared: string[];
};
const pairings: Pairing[] = [
  {
    name: "Riley",
    photo: "loader-1.webp",
    you: ["Jazz society", "Bouldering", "Corner café", "Stats, Tue 9am"],
    them: ["Stats, Tue 9am", "Jazz society", "Running club", "Corner café"],
    shared: ["Jazz society", "Stats, Tue 9am", "Corner café"],
  },
  {
    name: "Morgan",
    photo: "loader-2.webp",
    you: ["Bouldering", "Film club", "Library, 3rd floor", "Jazz society"],
    them: ["Library, 3rd floor", "K-dramas", "Film club", "Night market"],
    shared: ["Film club", "Library, 3rd floor"],
  },
  {
    name: "Sam",
    photo: "loader-4.webp",
    you: ["Corner café", "Indie gigs", "Film club", "Badminton"],
    them: ["Badminton", "Thrifting", "Indie gigs", "Corner café"],
    shared: ["Badminton", "Indie gigs", "Corner café"],
  },
];

// Layout in percent of the diagram's width (x) and height (y). The diagram
// is a size container, so everything scales with it via cqw.
const aspect = 330 / 420;
const columnRows = [32, 46, 60, 74];
const overlapRows: Record<number, number[]> = {
  1: [52],
  2: [45, 59],
  3: [38, 52, 66],
};
const circleX = { apart: [30, 70], together: [38, 62] };
const place = (x: number, y: number): CSSProperties => ({
  translate: `calc(${x}cqw - 50%) calc(${y * aspect}cqw - 50%)`,
});

// Timeline per pairing, in ms. Chips pop in while the circles are apart,
// the circles draw together, shared interests leave one after another,
// and the pairing clears out for the next one. Something is always moving.
const drawAt = 900;
const travel = 760;
const travelStagger = 150;
const leaveAt = 5200;
const nextAt = 5650;

type Phase = "apart" | "together" | "leaving";

export function CommonGround({ active }: { active: boolean }) {
  const [pairIndex, setPairIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("apart");
  const [count, setCount] = useState(0);
  const pairing = pairings[pairIndex];

  useEffect(() => {
    if (!active) return;
    const shared = pairings[pairIndex].shared.length;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("together");
      setCount(shared);
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, run: () => void) =>
      timers.push(window.setTimeout(run, ms));
    at(drawAt, () => setPhase("together"));
    for (let item = 0; item < shared; item++) {
      at(drawAt + travel + item * travelStagger, () => setCount(item + 1));
    }
    at(leaveAt, () => setPhase("leaving"));
    at(nextAt, () => {
      setPairIndex((value) => (value + 1) % pairings.length);
      setPhase("apart");
      setCount(0);
    });
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [active, pairIndex]);

  const together = phase !== "apart";
  const leaving = phase === "leaving";
  const rows = overlapRows[pairing.shared.length];

  const chips = (["you", "them"] as const).flatMap((side) =>
    pairing[side].map((label, row) => {
      const left = side === "you";
      const sharedIndex = pairing.shared.indexOf(label);
      const isShared = sharedIndex >= 0;
      const merged = isShared && count > sharedIndex;
      const x =
        isShared && together
          ? 50
          : left
            ? together
              ? 22
              : 24
            : together
              ? 78
              : 76;
      const y = isShared && together ? rows[sharedIndex] : columnRows[row];
      // The left copy becomes the merged chip; the right copy melts into it.
      const opacity = leaving
        ? 0
        : merged && !left
          ? 0
          : together && !isShared
            ? 0.55
            : 1;
      return (
        <div
          key={`${pairIndex}-${side}-${label}`}
          className="absolute top-0 left-0 [transition:translate_760ms_var(--ease-roll),opacity_420ms_ease,scale_420ms_var(--ease-roll)]"
          style={{
            ...place(x, y),
            opacity,
            scale: leaving ? "0.85" : merged ? "1.06" : "1",
            zIndex: merged ? 3 : isShared ? 2 : 1,
            transitionDelay:
              phase === "together" && isShared
                ? `${sharedIndex * travelStagger}ms, 0ms, 0ms`
                : "0ms",
          }}
        >
          <span
            className="relative flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full px-3 py-1.5 text-[clamp(11px,3.1cqw,13px)] leading-4 tracking-[-0.2px] shadow-[inset_0_0_0_0.5px_#fffa,2px_2px_4px_#0001] [animation:pop_520ms_var(--ease-spring)_both,float_5s_ease-in-out_infinite] [backdrop-filter:blur(20px)_saturate(1.8)] bg-[rgb(var(--surface-rgb)/62%)]"
            style={{
              animationDelay: `${row * 80 + (left ? 0 : 40)}ms, ${-row * 900 - (left ? 0 : 450)}ms`,
            }}
          >
            <span
              className="absolute inset-0 bg-[radial-gradient(120%_180%_at_100%_100%,var(--color-accent-soft)_0%,rgb(var(--glow-rgb))_30%,var(--color-accent)_62%,var(--color-accent-deep)_100%)] [transition:opacity_420ms_ease]"
              style={{ opacity: merged && !leaving ? 1 : 0 }}
            />
            <Heart
              className="relative size-3 shrink-0 [transition:width_420ms_var(--ease-roll),opacity_420ms_ease,margin_420ms_var(--ease-roll)]"
              fill="currentColor"
              style={
                merged
                  ? { width: "12px", color: "var(--color-foreground-on-dark)" }
                  : { width: 0, opacity: 0, marginRight: "-6px" }
              }
            />
            <span
              className="relative [transition:color_420ms_ease]"
              style={{
                color: merged
                  ? "var(--color-foreground-on-dark)"
                  : "var(--color-foreground)",
              }}
            >
              {label}
            </span>
          </span>
        </div>
      );
    }),
  );

  return (
    <div
      className="@container relative aspect-[420/330] w-full max-w-[480px] max-[991px]:mx-auto"
      aria-hidden="true"
    >
      {/* The overlap warms up as the first shared interest lands. */}
      <div
        className="absolute top-0 left-0 size-[34cqw] rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/55%),transparent)] blur-xl [transition:opacity_700ms_ease]"
        style={{ ...place(50, 52), opacity: count > 0 && !leaving ? 1 : 0 }}
      />
      {[
        { label: "You", photo: "loader-3.webp", side: 0 },
        { label: pairing.name, photo: pairing.photo, side: 1 },
      ].map(({ label, photo, side }) => (
        <div
          key={side}
          className="absolute top-0 left-0 size-[62cqw] rounded-full border border-[rgb(var(--surface-rgb)/32%)] bg-[rgb(var(--surface-rgb)/9%)] shadow-[inset_0_0_40px_rgb(var(--surface-rgb)/10%)] [transition:translate_900ms_var(--ease-roll)]"
          style={place(
            together ? circleX.together[side] : circleX.apart[side],
            50,
          )}
        >
          <div className="absolute top-0 left-1/2 size-[clamp(34px,10.5cqw,44px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0_4px_14px_#0004] ring-2 ring-[rgb(var(--surface-rgb)/85%)]">
            {/* biome-ignore lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */}
            <img
              key={photo}
              src={`/good-times/${photo}`}
              alt=""
              draggable={false}
              className="size-full animate-pop object-cover"
            />
          </div>
          <span
            key={label}
            className="absolute top-[12%] left-1/2 -translate-x-1/2 animate-pop whitespace-nowrap font-medium text-[clamp(11px,3.1cqw,13px)] text-foreground-on-dark/85"
          >
            {label}
          </span>
        </div>
      ))}
      {chips}
      <div
        className="absolute top-0 left-0 flex items-center gap-2 whitespace-nowrap rounded-full bg-action-primary px-4 py-2 font-medium text-foreground-on-dark text-[clamp(12px,3.3cqw,14px)] shadow-[0_10px_30px_#7e225366] [transition:opacity_420ms_ease,scale_520ms_var(--ease-spring)]"
        style={{
          ...place(50, 93),
          opacity: count > 0 && !leaving ? 1 : 0,
          scale: count > 0 && !leaving ? "1" : "0.7",
        }}
      >
        <Heart className="size-3.5" fill="currentColor" />
        <span className="relative inline-grid overflow-hidden tabular-nums">
          <span key={count} className="animate-pop">
            {count}
          </span>
        </span>
        in common
      </div>
    </div>
  );
}
