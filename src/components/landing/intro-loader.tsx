"use client";

import { Heart, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { ImageAsset } from "@/components/common/image-asset";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// The intro plays like someone flicking through a deck. Card 4 is on top.
// Each swipe is one unbroken motion sampled from `swipeX`: the card creeps,
// picks up speed and flies off, so there is never a stop between the drag
// and the flick. The next card starts moving while the last one is still
// leaving. Card 4 wobbles first (a hesitant first pick), card 2 is a double
// take (it leans to "like", then gets turned down), card 1 is instant.
// Card 0 is the match.
type IntroSwipe = {
  card: number;
  side: -1 | 1;
  duration: number;
  // Delay after the previous card has left, in ms.
  gap: number;
  // Exponent of the speed-up: lower starts moving sooner.
  pace?: number;
  shape?: "hesitant" | "double-take";
};
const introSwipes: IntroSwipe[] = [
  { card: 4, side: -1, duration: 1040, gap: 0, shape: "hesitant" },
  { card: 3, side: 1, duration: 620, gap: 40, pace: 2.3 },
  {
    card: 2,
    side: -1,
    duration: 940,
    gap: 20,
    pace: 2.6,
    shape: "double-take",
  },
  { card: 1, side: 1, duration: 460, gap: 70, pace: 1.9 },
];
const introStart = 1080;
// A sin² hump: rises and falls back to 0 by `end`, with no kink at either side.
const hump = (u: number, end: number) =>
  u >= end ? 0 : Math.sin(Math.PI * (u / end)) ** 2;
// Horizontal travel in card widths at progress `u`, toward the chosen side.
const swipeX = (u: number, distance: number, swipe: IntroSwipe) => {
  const travel = distance * u ** (swipe.pace ?? 2.6);
  if (swipe.shape === "hesitant") return travel - 0.07 * hump(u, 0.45);
  if (swipe.shape === "double-take") return travel - 0.24 * hump(u, 0.6);
  return travel;
};
const introCards = [0, 1, 2, 3, 4];
const stackDepth = (card: number) => 4 - card;
const stackPlace = (depth: number) => ({
  translate: `0 ${depth * -33}px`,
  scale: `${1 - depth * 0.1}`,
});

function IntroStamp({ like }: { like: boolean }) {
  const Icon = like ? Heart : X;
  return (
    <span
      data-stamp={like ? "like" : "nope"}
      className={`absolute top-5 flex items-center gap-1.5 rounded-full border-2 bg-surface/90 px-3 py-1 font-semibold text-sm tracking-[0.08em] opacity-0 shadow-[0_6px_20px_#0002] ${
        like
          ? "left-5 -rotate-12 border-accent text-accent-deep"
          : "right-5 rotate-12 border-foreground-muted text-foreground-secondary"
      }`}
    >
      <Icon className="size-4" fill={like ? "currentColor" : "none"} />
      {like ? "LIKE" : "NOPE"}
    </span>
  );
}

export function IntroLoader() {
  const [loading, setLoading] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (
      sessionStorage.getItem("simetry-intro") ||
      window.location.hash ||
      window.scrollY > 0 ||
      prefersReducedMotion()
    ) {
      setLoading(false);
      return;
    }
    const overlay = overlayRef.current;
    const stack = stackRef.current;
    if (!overlay || !stack) return;

    const root = getComputedStyle(document.documentElement);
    const spring = root.getPropertyValue("--ease-spring").trim() || "ease-out";
    const roll = root.getPropertyValue("--ease-roll").trim() || "ease-out";
    const width = stack.offsetWidth;
    const offscreen = window.innerWidth / 2 + width * 1.2;
    const animations: Animation[] = [];
    const run = (
      element: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (element) animations.push(element.animate(keyframes, options));
    };
    const cardAt = (card: number) =>
      stack.querySelector<HTMLElement>(`[data-card="${card}"]`);
    const faceOf = (card: number) => cardAt(card)?.firstElementChild ?? null;
    const stampOf = (card: number, like: boolean) =>
      cardAt(card)?.querySelector(`[data-stamp="${like ? "like" : "nope"}"]`) ??
      null;

    // Deal in: every card rises out of the middle into a fanned stack.
    for (const card of introCards) {
      const depth = stackDepth(card);
      run(
        cardAt(card),
        [
          { translate: "0 0", scale: "0.5" },
          {
            offset: 0.38,
            translate: `0 ${depth * -35}px`,
            scale: `${1.05 - depth * 0.1}`,
          },
          { offset: 0.58, scale: `${1.055 - depth * 0.1}` },
          stackPlace(depth),
        ],
        { duration: 1050, delay: card * 55, easing: "linear", fill: "both" },
      );
    }

    const distance = offscreen / width;
    const samples = 40;
    let start = introStart;
    let leave = introStart;
    introSwipes.forEach((swipe, order) => {
      const { card, side, duration } = swipe;
      start = order === 0 ? introStart : leave + swipe.gap;
      const frames: Keyframe[] = [];
      const like: Keyframe[] = [];
      const nope: Keyframe[] = [];
      let leaveAt = 1;
      for (let step = 0; step <= samples; step++) {
        const u = step / samples;
        const across = side * swipeX(u, distance, swipe);
        const x = across * width;
        const y = Math.abs(x) * (0.2 * u - 0.04);
        frames.push({
          offset: u,
          transform: `translate(${x}px, ${y}px) rotate(${across * 12}deg)`,
        });
        const stamp = (amount: number) => {
          const opacity = clamp((amount - 0.03) / 0.1);
          return { offset: u, opacity, scale: `${0.7 + opacity * 0.3}` };
        };
        like.push(stamp(across));
        nope.push(stamp(-across));
        if (leaveAt === 1 && across * side > 0.5) leaveAt = u;
      }
      const timing: KeyframeAnimationOptions = {
        duration,
        delay: start,
        easing: "linear",
        fill: "forwards",
      };
      run(faceOf(card), frames, timing);
      run(stampOf(card, true), like, timing);
      run(stampOf(card, false), nope, timing);
      leave = start + leaveAt * duration;

      // Every card below steps up one place once this one is on its way out.
      for (const below of introCards.filter((other) => other < card)) {
        const depth = stackDepth(below) - order;
        run(cardAt(below), [stackPlace(depth), stackPlace(depth - 1)], {
          duration: 620,
          delay: leave - 60,
          easing: spring,
          fill: "forwards",
        });
      }
    });

    // The match: the last card pops while it is still settling on top.
    const matchAt = leave + 240;
    run(
      faceOf(0),
      [
        { transform: "scale(1)" },
        { offset: 0.35, transform: "scale(1.07)" },
        { transform: "scale(1)" },
      ],
      { duration: 640, delay: matchAt, easing: spring, fill: "forwards" },
    );
    run(
      cardAt(0)?.querySelector("[data-match]") ?? null,
      [
        { opacity: 0, scale: "0.3", rotate: "-20deg" },
        { opacity: 1, scale: "1", rotate: "0deg" },
      ],
      { duration: 520, delay: matchAt + 60, easing: spring, fill: "forwards" },
    );

    run(overlay, [{ translate: "0 0" }, { translate: "0 100%" }], {
      duration: 900,
      delay: matchAt + 420,
      easing: roll,
      fill: "forwards",
    });

    const exit = animations.at(-1);
    exit?.finished
      .then(() => {
        sessionStorage.setItem("simetry-intro", "seen");
        setLoading(false);
      })
      .catch(() => {});
    return () => {
      for (const animation of animations) animation.cancel();
    };
  }, []);

  if (!loading) return null;
  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-surface-muted motion-reduce:hidden"
      aria-hidden="true"
    >
      <div ref={stackRef} className="relative aspect-[3/4] w-[min(320px,66vw)]">
        {introCards.map((card) => (
          <div
            key={card}
            data-card={card}
            className="absolute inset-0 scale-50"
          >
            <div className="relative size-full origin-[50%_115%] overflow-hidden rounded-2xl shadow-[0_2px_6px_#0002]">
              <ImageAsset
                className="size-full object-cover"
                file={`loader-${card}.webp`}
                eager
              />
              {card === 0 ? (
                <span
                  data-match
                  className="absolute inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-2 rounded-full bg-action-primary px-4 py-2 font-semibold text-foreground-on-dark text-sm opacity-0 shadow-[0_10px_30px_#7e225366]"
                >
                  <Heart className="size-4" fill="currentColor" />
                  It’s a match
                </span>
              ) : (
                <>
                  <IntroStamp like />
                  <IntroStamp like={false} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
