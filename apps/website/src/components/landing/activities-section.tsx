"use client";

import {
  type CSSProperties,
  type FocusEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ImageAsset, ResponsiveImage } from "@/components/common/image-asset";
import { useVisibility } from "@/hooks/use-visibility";
import { useI18n } from "@/i18n/client";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// Title, when it could happen, and photo.
const activities = [
  ["readingLists", "tuesday", "date-reading-lists"],
  ["library", "freeHour", "date-library"],
  ["cafe", "lunch", "date-cafe"],
  ["playlist", "afterClass", "date-playlist"],
  ["studyBreak", "wednesday", "date-study-break"],
  ["note", "beforeLecture", "date-note"],
  ["yoga", "thursday", "date-yoga"],
  ["recCentre", "friday", "date-rec-centre"],
  ["writing", "freeHour", "date-writing"],
  ["call", "monday", "date-call"],
  ["market", "saturday", "date-market"],
] as const;

// How long a card stays in front before the fan turns by itself.
const turnTime = 3500;
// The longest a card takes to leave the stack, its wait included.
const openTime = 1600;

export function ActivitiesSection() {
  const words = useI18n().t.activities;
  const [angles, setAngles] = useState([0, 1, 2, 3, 4, 5, -5, -4, -3, -2, -1]);
  const [index, setIndex] = useState(0);
  const fan = useRef<HTMLDivElement>(null);
  const [stage, visible] = useVisibility<HTMLDivElement>(0.35);
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [held, setHeld] = useState(false);

  // The cards fan out of one stack as they come into view, and fold back into
  // it on the way out.
  useEffect(() => {
    setOpen(visible || prefersReducedMotion());
    setSettled(false);
    const timer = window.setTimeout(() => setSettled(true), openTime);
    return () => window.clearTimeout(timer);
  }, [visible]);
  // Scrolling past the section turns the whole fan around the same pivot,
  // about 2.5 cards from entering to leaving the viewport. The current card
  // is centred when the section is centred, so the buttons still line up.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let pending = 0;
    function update() {
      const element = fan.current;
      const section = element?.closest("section");
      if (!element || !section) return;
      const rect = section.getBoundingClientRect();
      const progress = clamp(
        (innerHeight - rect.top) / (innerHeight + rect.height),
      );
      element.style.setProperty("--scroll-turn", `${(progress - 0.5) * 2.5}`);
    }
    const schedule = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(pending);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);
  const move = useCallback((direction: number) => {
    setIndex(
      (value) => (value + direction + activities.length) % activities.length,
    );
    setAngles((values) =>
      values.map((angle) => {
        const next = angle - direction;
        return next > 5 ? next - 11 : next < -5 ? next + 11 : next;
      }),
    );
  }, []);
  // Turns by itself while on screen. A button starts the wait again, and
  // keyboard focus on the buttons holds it still.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `index` restarts the wait after a button press.
  useEffect(() => {
    if (!visible || !settled || held || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => move(1), turnTime);
    return () => window.clearTimeout(timer);
  }, [index, visible, settled, held, move]);
  const hold = (event: FocusEvent<HTMLButtonElement>) =>
    setHeld(event.target.matches(":focus-visible"));
  const release = () => setHeld(false);
  // Per-blur-layer mask (fades the photo into the label gradient) and the
  // height each layer's image is cropped to, as a fraction of the card
  // height. Bespoke per-layer art direction, kept inline rather than as
  // `.blur-1/2/3` CSS modifier classes.
  const blurLayers = [
    {
      maskClass: "[mask-image:linear-gradient(transparent_50%,black_75%)]",
      heightClass: "h-[calc(var(--card-height)*0.55)]",
    },
    {
      maskClass: "[mask-image:linear-gradient(transparent_70%,black_90%)]",
      heightClass: "h-[calc(var(--card-height)*0.35)]",
    },
    {
      maskClass: "[mask-image:linear-gradient(transparent_85%,black_100%)]",
      heightClass: "h-[calc(var(--card-height)*0.2)]",
    },
  ];

  return (
    <section
      className="py-[var(--section-space)] text-center"
      aria-roledescription={words.carousel}
      aria-label={words.label}
    >
      <div className="mx-auto max-w-3xl px-[var(--gutter)]">
        <h2 className="mx-auto mb-6 max-w-[640px] max-[767px]:mb-3">
          {words.title}
        </h2>
        <p className="text-balance">{words.body}</p>
      </div>
      <div
        ref={stage}
        className="relative touch-pan-y pt-20 max-[991px]:pt-12 max-[767px]:pt-8 [--angle-step:18deg] [--card-height:420px] [--card-width:320px] [--pivot:1575px] max-[767px]:[--angle-step:12deg] max-[767px]:[--card-height:315px] max-[767px]:[--card-width:240px] max-[767px]:[--pivot:1496.25px]"
      >
        <div
          ref={fan}
          className="relative mx-auto h-[var(--card-height)] w-[var(--card-width)] [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--scroll-turn,0)*var(--angle-step)*-1))]"
        >
          {activities.map(([title, when, file], item) => (
            <article
              key={file}
              aria-hidden={item !== index}
              className="absolute inset-0 flex items-end overflow-hidden rounded-[20px] bg-surface-dark text-left text-foreground-on-dark shadow-none [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--angle)*var(--angle-step)*var(--open)))] [transition:transform_var(--slide-duration)_var(--ease-carousel)_var(--delay)] after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/64%))]"
              style={
                {
                  "--angle": angles[item],
                  "--open": open ? 1 : 0,
                  "--slide-duration":
                    Math.abs(angles[item]) >= 5 ? "0ms" : "1000ms",
                  // One card after another while the fan opens or closes.
                  "--delay": settled
                    ? "-28ms"
                    : `${Math.abs(angles[item]) * 90}ms`,
                  // The front card stays on top of the closed stack.
                  zIndex: 6 - Math.abs(angles[item]),
                } as CSSProperties
              }
            >
              <ResponsiveImage
                className="absolute inset-0 h-full w-full"
                imgClassName="block h-full w-full object-cover"
                file={`${file}.webp`}
                alt={words.alts[title]}
              />
              <span className="absolute top-4 left-4 z-[2] rounded-full bg-surface px-3.5 py-1.5 text-sm text-foreground">
                {words.when[when]}
              </span>
              <div className="relative z-[1] w-full before:absolute before:inset-0 before:z-[1] before:content-[''] before:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/72%))]">
                {blurLayers.map(({ maskClass, heightClass }, index) => (
                  <div
                    className={`absolute inset-x-0 bottom-0 h-full overflow-visible ${maskClass}`}
                    key={maskClass}
                  >
                    <ImageAsset
                      file={`${file}-blur${index + 1}.webp`}
                      className={`absolute bottom-0 w-full object-fill ${heightClass}`}
                    />
                  </div>
                ))}
                <h3 className="relative z-[1] p-8 text-[26px] leading-[1.12] tracking-[-0.02em]">
                  {words.ideas[title]}
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="relative z-10 mt-12 mb-20 flex justify-center gap-4 max-[991px]:mb-0 max-[767px]:mt-6">
          <button
            type="button"
            aria-label={words.previous}
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(-1)}
            onFocus={hold}
            onBlur={release}
          >
            <ImageAsset className="h-5 w-5" file="previous.svg" />
          </button>
          <button
            type="button"
            aria-label={words.following}
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(1)}
            onFocus={hold}
            onBlur={release}
          >
            <ImageAsset className="h-5 w-5" file="next.svg" />
          </button>
        </div>
      </div>
    </section>
  );
}
