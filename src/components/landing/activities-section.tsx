"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ImageAsset, ResponsiveImage } from "@/components/common/image-asset";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

const activities = [
  ["Swap reading lists", "01-open-something-you-saved"],
  ["Meet at the library", "02-pick-up-a-book"],
  ["Find a student-budget café", "03-check-in-with-your-finances"],
  ["Make a shared playlist", "04-create-your-soundtrack"],
  ["Take a study break", "03-sit-and-breathe", "05-sit-and-breathe"],
  ["Leave a handwritten note", "06-send-a-thank-you"],
  ["Try a campus yoga class", "01-do-a-quick-stretch", "07-do-a-quick-stretch"],
  ["Meet at the rec centre", "08-do-a-5-minute-workout"],
  [
    "Trade writing prompts",
    "02-return-to-your-writing",
    "09-return-to-your-writing",
  ],
  ["Call after class", "10-reach-out-to-a-friend"],
  ["Browse a campus market", "05-clear-a-corner", "11-clear-a-corner"],
];

export function ActivitiesSection() {
  const [angles, setAngles] = useState([0, 1, 2, 3, 4, 5, -5, -4, -3, -2, -1]);
  const [index, setIndex] = useState(0);
  const fan = useRef<HTMLDivElement>(null);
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
  function move(direction: number) {
    setIndex(
      (value) => (value + direction + activities.length) % activities.length,
    );
    setAngles((values) =>
      values.map((angle) => {
        const next = angle - direction;
        return next > 5 ? next - 11 : next < -5 ? next + 11 : next;
      }),
    );
  }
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
      aria-roledescription="carousel"
      aria-label="Campus date ideas"
    >
      <div className="mx-auto max-w-3xl px-[var(--gutter)]">
        <h2 className="mx-auto mb-6 max-w-[640px] max-[767px]:mb-3">
          First dates between classes
        </h2>
        <p>
          Start with something you both like. Even a free hour on campus can be
          a first date.
        </p>
      </div>
      <div className="relative touch-pan-y pt-20 max-[991px]:pt-12 max-[767px]:pt-8 [--angle-step:18deg] [--card-height:420px] [--card-width:320px] [--pivot:1575px] max-[767px]:[--angle-step:12deg] max-[767px]:[--card-height:315px] max-[767px]:[--card-width:240px] max-[767px]:[--pivot:1496.25px]">
        <div
          ref={fan}
          className="relative mx-auto h-[var(--card-height)] w-[var(--card-width)] [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--scroll-turn,0)*var(--angle-step)*-1))]"
        >
          {activities.map(([title, file, blur = file], item) => (
            <article
              key={file}
              aria-hidden={item !== index}
              className="absolute inset-0 flex items-end overflow-hidden rounded-[20px] bg-surface-dark text-left text-foreground-on-dark shadow-none [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--angle)*var(--angle-step)))] [transition:transform_var(--slide-duration)_var(--ease-carousel)_-28ms] after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/64%))]"
              style={
                {
                  "--angle": angles[item],
                  "--slide-duration":
                    Math.abs(angles[item]) >= 5 ? "0ms" : "1000ms",
                } as CSSProperties
              }
            >
              <ResponsiveImage
                className="absolute inset-0 h-full w-full"
                imgClassName="block h-full w-full object-cover"
                file={`${file}.webp`}
              />
              <div className="relative z-[1] w-full before:absolute before:inset-0 before:z-[1] before:content-[''] before:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/72%))]">
                {blurLayers.map(({ maskClass, heightClass }, index) => (
                  <div
                    className={`absolute inset-x-0 bottom-0 h-full overflow-visible ${maskClass}`}
                    key={maskClass}
                  >
                    <ImageAsset
                      file={`${blur}-blur${index + 1}.webp`}
                      className={`absolute bottom-0 w-full object-fill ${heightClass}`}
                    />
                  </div>
                ))}
                <h3 className="relative z-[1] p-8 text-[26px] leading-[1.12] tracking-[-0.02em]">
                  {title}
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="relative mt-12 mb-20 flex justify-center gap-4 max-[991px]:mb-0 max-[767px]:mt-6">
          <button
            type="button"
            aria-label="Previous date idea"
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(-1)}
          >
            <ImageAsset className="h-5 w-5" file="previous.svg" />
          </button>
          <button
            type="button"
            aria-label="Next date idea"
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(1)}
          >
            <ImageAsset className="h-5 w-5" file="next.svg" />
          </button>
        </div>
      </div>
    </section>
  );
}
