"use client";

import { useEffect, useRef } from "react";
import { AppPhone } from "@/components/common/app-phone";
import { ImageAsset } from "@/components/common/image-asset";
import { useI18n } from "@/i18n/client";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

const features = [
  { key: "date", phone: "feature-date-logo", art: 3, yellow: false },
  { key: "profile", phone: "feature-profile-common", art: 2, yellow: true },
  { key: "friends", phone: "feature-friends", art: 3, yellow: false },
] as const;

export function FeaturesSection() {
  const words = useI18n().t.features;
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
    "absolute top-[-101.52%] h-[303.03%] w-full max-w-none object-fill";
  // A yellow glow is a file drawn in that colour, kept soft, with no tint.
  const landscape = (card: number, layer: "bg" | "fg", yellow: boolean) => ({
    className: `${landscapeClass} ${yellow ? "opacity-60" : layer === "bg" ? "-translate-y-[20%] opacity-60 [filter:var(--art-tint)]" : "[filter:var(--art-tint)]"}`,
    file: `card${card}-${layer}${yellow ? "-yellow" : ""}.webp`,
  });
  // Each card's phone mockup sits at a slightly different offset and (for
  // cards 2-3) counter-scrolls against --travel; bespoke art direction, so
  // it stays per-index data rather than `nth-child` CSS.
  const featurePhoneClass = (index: number) =>
    index === 0
      ? "absolute top-[-45.4%] left-[10.45%] w-[96%] max-w-none [translate:0_var(--travel)]"
      : index === 1
        ? "absolute top-[-5.46%] left-[-9.42%] w-[102.39%] max-w-none [translate:0_calc(-1*var(--travel))]"
        : "absolute top-[-20%] left-[3%] w-[86%] max-w-none [translate:0_calc(-0.2*var(--travel))]";
  const featureCopyBg =
    "bg-[linear-gradient(transparent,var(--color-surface)_42%)]";
  // The first phone hangs lower, so its fade starts higher, over the artwork.
  const featureCopyBgTall =
    "bg-surface before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-24 before:bg-[linear-gradient(transparent,rgb(var(--surface-rgb)/70%)_60%,var(--color-surface))]";
  const featureCopyBgReversed =
    "bg-[linear-gradient(var(--color-surface)_58%,transparent)]";

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] text-center"
      id="features"
    >
      <div className="mx-auto mb-20 max-w-[768px] min-[768px]:max-[991px]:mb-12 max-[767px]:mb-8">
        <h2 className="mb-6 max-[767px]:mb-3">{words.title}</h2>
        <p className="text-balance text-foreground-secondary">{words.body}</p>
      </div>
      <div
        className="mx-auto grid max-w-7xl grid-cols-3 gap-8 max-[991px]:grid-cols-1 max-[991px]:gap-6"
        ref={frame}
      >
        {features.map(({ key, phone, art, yellow }, index) => (
          <article
            className={`isolate flex flex-col overflow-hidden rounded-[32px] border border-surface bg-surface text-left shadow-[var(--glass-shadow)] ${index === 1 ? "flex-col-reverse" : ""}`}
            key={key}
          >
            <div className="relative aspect-[403.33/392.05]">
              {/* The first card borrows the third's artwork, mirrored. */}
              <ImageAsset
                {...landscape(art, "bg", yellow)}
                {...(index === 0 && {
                  className: `${landscape(art, "bg", yellow).className} -scale-x-100`,
                })}
              />
              <AppPhone
                className={featurePhoneClass(index)}
                name={phone}
                alt={words[key].alt}
              />
              <ImageAsset {...landscape(art, "fg", false)} />
            </div>
            <div
              className={`relative min-h-[165.84px] flex-1 px-8 pt-8 min-[768px]:max-[991px]:min-h-[138.83px] max-[767px]:min-h-[159.11px] ${index === 1 ? `pb-2 ${featureCopyBgReversed}` : index === 0 ? `pb-8 ${featureCopyBgTall}` : `pb-8 ${featureCopyBg}`}`}
            >
              <h3 className="mb-3 text-[32px] leading-[1.12] tracking-[-0.03em] max-[767px]:text-[26px]">
                {words[key].title}
              </h3>
              <p className="text-foreground-secondary">{words[key].body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
