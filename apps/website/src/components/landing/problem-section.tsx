"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BackgroundVideo } from "@/components/common/background-video";
import {
  books,
  booth,
  cap,
  coffee,
  stickerColours,
} from "@/components/landing/stickers/icons";
import { Sticker } from "@/components/landing/stickers/sticker";
import { useVisibility } from "@/hooks/use-visibility";
import { useI18n } from "@/i18n/client";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// One sticker per place, in the order of `problem.places` in the dictionaries.
const placeStickers = [books, cap, coffee, booth];
const placeImageShape = "mr-[0.16em] inline-block size-[0.92em] align-[-0.1em]";

function ProblemHeadline({
  rotation,
  onChange,
}: {
  rotation: number;
  onChange: () => void;
}) {
  const { locale, t } = useI18n();
  const { problem } = t;
  // The hand-placed line breaks fit the English words only. Other languages
  // break after the place and balance the rest.
  const english = locale === "en";
  const problemWords = problem.places;
  const headline = useRef<HTMLHeadingElement>(null);
  const slot = useRef<HTMLButtonElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const current = rotation % problemWords.length;
  const previous = (rotation - 1) % problemWords.length;

  useLayoutEffect(() => {
    const heading = headline.current;
    const container = slot.current;
    const word = words.current[current];
    if (!heading || !container || !word) return;

    const resize = () => {
      container.style.inlineSize = `${word.getBoundingClientRect().width}px`;
    };
    const animate =
      container.style.inlineSize !== "" && !prefersReducedMotion();
    const fragments = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-word-shift]"),
    );
    const previousPositions = animate
      ? fragments.map((fragment) => fragment.getBoundingClientRect().left)
      : [];
    resize();

    const animations: Animation[] = [];
    if (animate) {
      const easing = getComputedStyle(container)
        .getPropertyValue("--word-in")
        .trim();
      fragments.forEach((fragment, index) => {
        const distance =
          previousPositions[index] - fragment.getBoundingClientRect().left;
        if (Math.abs(distance) < 0.1) return;
        // Move from the previous line position without relaying out the text each frame.
        animations.push(
          fragment.animate(
            [
              { transform: `translateX(${distance}px)` },
              { transform: "translateX(0px)" },
            ],
            { duration: 600, easing },
          ),
        );
      });
    }

    const observer = new ResizeObserver(resize);
    observer.observe(word);
    return () => {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, [current]);

  return (
    <h2
      className={`mx-auto max-w-[min(960px,calc(100%-2*var(--gutter)))] text-center max-[767px]:max-w-none ${english ? "text-wrap" : "text-balance"}`}
      ref={headline}
    >
      <span className="inline-block" data-word-shift>
        {problem.start}
      </span>{" "}
      {english && <br className="problem-break before-word" />}
      <button
        type="button"
        className="problem-word relative inline-block text-accent [clip-path:inset(-0.02em_-2em_-0.1em)]"
        ref={slot}
        onClick={onChange}
        title={problem.change}
        data-word-shift
      >
        <span className="invisible whitespace-nowrap" aria-hidden="true">
          <span className={placeImageShape} />
          <span
            className="before:content-[attr(data-word)]"
            data-word={problemWords[0]}
          />
        </span>
        {problemWords.map((word, index) => (
          <span
            className="invisible absolute top-0 left-0 w-max whitespace-nowrap data-[state]:visible data-[state=entering]:animate-[problem-word-in_600ms_var(--word-in)_both] data-[state=leaving]:animate-[problem-word-out_600ms_var(--word-out)_both] motion-reduce:data-[state=entering]:animate-none motion-reduce:data-[state=leaving]:invisible"
            data-state={
              index === current
                ? rotation === 0
                  ? "initial"
                  : "entering"
                : index === previous
                  ? "leaving"
                  : undefined
            }
            ref={(element) => {
              words.current[index] = element;
            }}
            aria-hidden={index !== current}
            key={word}
          >
            {/* The canvas is larger than its space: a sticker keeps room around
                itself to swing. */}
            <span className={`relative ${placeImageShape}`}>
              <Sticker
                className="absolute top-[-22%] left-[-22%] size-[144%]"
                icon={placeStickers[index]}
                palette={stickerColours}
                active={index === current}
              />
            </span>
            {/* Only the first place is written into the heading. The others
                are drawn by CSS, so search engines read one sentence. */}
            {index === 0 ? (
              word
            ) : (
              <span
                className="before:content-[attr(data-word)]"
                data-word={word}
              />
            )}
          </span>
        ))}
      </button>{" "}
      <br className={english ? "problem-break after-word" : undefined} />
      <span className="inline-block" data-word-shift>
        {problem.but}
      </span>{" "}
      {english && <br className="problem-break after-but" />}
      <span className="inline-block" data-word-shift>
        {problem.you}
      </span>{" "}
      {english && <br className="problem-break after-youre" />}
      {problem.rest} <br className="problem-break after-instead" />
      {problem.next}
    </h2>
  );
}

export function ProblemSection() {
  const [section, visible] = useVisibility<HTMLElement>();
  const [rotation, setRotation] = useState(0);
  const video = useRef<HTMLDivElement>(null);
  const small = useRef<HTMLDivElement>(null);
  const large = useRef<HTMLDivElement>(null);

  const showNext = () => setRotation((value) => value + 1);

  // Restarts after each change, so a clicked place gets its full turn.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `rotation` restarts the timer.
  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    const timer = window.setTimeout(
      () => setRotation((value) => value + 1),
      2500,
    );
    return () => window.clearTimeout(timer);
  }, [visible, rotation]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (
        !section.current ||
        !small.current ||
        !large.current ||
        !video.current
      )
        return;
      const origin = section.current.getBoundingClientRect();
      const start = small.current.getBoundingClientRect();
      const end = large.current.getBoundingClientRect();
      const isMobile = matchMedia("(max-width: 767px)").matches;
      const progress = clamp(
        (-origin.top - innerHeight * 0.135) / (innerHeight * 0.865),
      );
      const amount = isMobile || prefersReducedMotion() ? 0 : progress;
      const interpolate = (a: number, b: number) => a + (b - a) * amount;
      const height = interpolate(start.height, end.height);
      const centered =
        (innerHeight - height) / 2 + Math.min(0, origin.top + innerHeight);
      const left = interpolate(start.left, end.left) - origin.left;
      const top = (amount > 0 ? centered : start.top) - origin.top;
      // From 768px the box keeps the large size and is scaled and moved, both
      // shaped alike. Changing its size on each frame counts as the page
      // jumping (layout shift), which search ranking measures.
      const box = isMobile || !end.width ? start : end;
      const scale = interpolate(start.width, end.width) / box.width;
      const media = video.current.style;
      media.width = `${box.width}px`;
      media.height = `${box.height}px`;
      media.transform = `translate(${left}px, ${top}px) scale(${scale})`;
      media.setProperty("--scale", `${scale}`);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [section]);

  return (
    <section
      className="relative h-[200svh] max-[767px]:h-auto motion-reduce:min-[768px]:h-[100svh]"
      ref={section}
    >
      <div className="relative flex h-[100svh] flex-col items-center justify-center gap-12 max-[767px]:h-auto max-[767px]:gap-8 max-[767px]:px-[var(--gutter)] max-[767px]:py-10">
        <ProblemHeadline rotation={rotation} onChange={showNext} />
        <div
          className="w-[320px] aspect-[720/404.4] max-[767px]:w-full max-[767px]:aspect-[4/3]"
          ref={small}
        />
      </div>
      <div
        className="absolute top-[75%] left-1/2 w-[min(calc(100%-2*var(--gutter)-48px),1232px)] aspect-[720/404.4] -translate-x-1/2 -translate-y-1/2 max-[767px]:hidden motion-reduce:min-[768px]:hidden"
        ref={large}
      />
      <div
        // The radius is divided by the scale, so the corners stay the same.
        className="absolute top-0 left-0 size-0 origin-top-left overflow-hidden rounded-[calc(var(--radius-4xl)/var(--scale,1))] max-[767px]:rounded-3xl"
        ref={video}
      >
        <BackgroundVideo
          className="block h-full w-full object-cover"
          visible={visible}
          file="crush-glance.mp4"
          poster="crush-glance-poster.webp"
        />
      </div>
    </section>
  );
}
