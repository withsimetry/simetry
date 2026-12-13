"use client";

import { useEffect, useRef } from "react";
import { ImageAsset } from "@/components/common/image-asset";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

const features = [
  {
    title: "Campus-first discovery",
    body: "Find fellow students with shared interests and familiar places.",
    phone: "phone-timer.webp",
  },
  {
    title: "Profiles with a starting point",
    body: "Put a favourite campus spot or a first-date idea on your profile.",
    phone: "phone-activities.webp",
  },
  {
    title: "Chat after a mutual match",
    body: "When you both want to connect, start a conversation at your own pace.",
    phone: "phone-time.webp",
  },
] as const;

export function FeaturesSection() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let pending = 0;
    function update() {
      if (!frame.current) return;
      for (const card of frame.current.children) {
        const element = card as HTMLElement;
        const rect = element.getBoundingClientRect();
        const progress = clamp(
          (innerHeight - rect.top) / (innerHeight + rect.height),
        );
        element.style.setProperty("--travel", `${(progress - 0.5) * 180}px`);
      }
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

  const landscapeClass =
    "absolute top-[-101.52%] h-[303.03%] w-full max-w-none object-fill [filter:var(--art-tint)]";
  // Each card's phone mockup sits at a slightly different offset and (for
  // cards 2-3) counter-scrolls against --travel; bespoke art direction, so
  // it stays per-index data rather than `nth-child` CSS.
  const featurePhoneClass = (index: number) =>
    index === 0
      ? "absolute top-[-45.4%] left-[10.45%] w-[96%] max-w-none [translate:0_var(--travel)]"
      : index === 1
        ? "absolute top-[-5.46%] left-[-9.42%] w-[102.39%] max-w-none [translate:0_calc(-1*var(--travel))]"
        : "absolute top-[10.16%] left-[-3.6%] w-[93.52%] max-w-none [translate:0_calc(-1*var(--travel))]";
  const featureCopyBg =
    "bg-[linear-gradient(transparent,var(--color-surface)_42%)]";
  const featureCopyBgReversed =
    "bg-[linear-gradient(var(--color-surface)_58%,transparent)]";

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] text-center"
      id="features"
    >
      <div className="mx-auto mb-20 max-w-[768px] min-[768px]:max-[991px]:mb-12 max-[767px]:mb-8">
        <h2 className="mb-6 max-[767px]:mb-3">Dating that fits campus life</h2>
        <p className="text-foreground-secondary">
          A look at what we’re designing for Simetry.
        </p>
      </div>
      <div
        className="mx-auto grid max-w-7xl grid-cols-3 gap-8 max-[991px]:grid-cols-1 max-[991px]:gap-6"
        ref={frame}
      >
        {features.map(({ title, body, phone }, index) => (
          <article
            className={`isolate flex flex-col overflow-hidden rounded-[32px] border border-surface bg-surface text-left shadow-[var(--glass-shadow)] ${index === 1 ? "flex-col-reverse" : ""}`}
            key={title}
          >
            <div className="relative aspect-[403.33/392.05]">
              <ImageAsset
                className={landscapeClass}
                file={`card${index + 1}-bg.webp`}
              />
              <ImageAsset className={featurePhoneClass(index)} file={phone} />
              <ImageAsset
                className={landscapeClass}
                file={`card${index + 1}-fg.webp`}
              />
            </div>
            <div
              className={`relative min-h-[165.84px] px-8 pt-8 pb-2 min-[768px]:max-[991px]:min-h-[138.83px] max-[767px]:min-h-[159.11px] ${index === 1 ? featureCopyBgReversed : featureCopyBg}`}
            >
              <h3 className="mb-3 text-[32px] leading-[1.12] tracking-[-0.03em] max-[767px]:text-[26px]">
                {title}
              </h3>
              <p className="text-foreground-secondary">{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
