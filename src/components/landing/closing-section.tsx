"use client";

import { useEffect, useRef } from "react";
import { ImageAsset } from "@/components/common/image-asset";
import { PreviewActions } from "@/components/landing/preview-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { asset } from "@/lib/assets";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// The two closing-wash accent layers, each a differently sized/rotated/
// blended copy of the wash image. Bespoke art direction (not a formula),
// so it's per-layer data instead of `nth-child`/`:first-child` CSS.
const closingWashLayers = [
  "absolute aspect-square w-[885.05px] left-[calc(50%+32px)] top-[calc(100%-1221.84px)] -translate-x-1/2 translate-y-1/2 rotate-[44.15deg] [mix-blend-mode:color-dodge] max-[767px]:w-[548.72px] max-[767px]:left-[calc(50%+19.83px)] max-[767px]:top-[calc(100%-757.53px)]",
  "absolute aspect-square w-[897.05px] left-[calc(50%+188px)] top-[381.8px] -translate-x-1/2 -translate-y-1/2 rotate-[-135.85deg] [mix-blend-mode:lighten] max-[767px]:w-[556.17px] max-[767px]:left-[calc(50%+116.55px)] max-[767px]:top-[236.72px]",
];

export function ClosingSection() {
  const region = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    function update() {
      if (!region.current) return;
      const progress = clamp(
        region.current.getBoundingClientRect().top / innerHeight,
      );
      region.current.style.setProperty(
        "--mark-rotation",
        `${-30 * progress}deg`,
      );
      region.current.style.setProperty("--mark-offset", `${30 * progress}%`);
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
    };
  }, []);
  return (
    <div
      className="relative -mt-px overflow-x-hidden px-[var(--gutter)] pt-[calc(var(--section-space)+1px)] pb-12 text-center bg-[linear-gradient(var(--color-canvas)_0%,var(--color-accent-soft)_31.049%,var(--color-accent)_84.072%,var(--color-accent-deep)_99.358%)] max-[991px]:pb-28 max-[767px]:pb-26 max-[767px]:bg-[linear-gradient(var(--color-canvas)_0%,var(--color-accent-soft)_26%,var(--color-accent)_60%,var(--color-accent-deep)_82%)]"
      id="bottom"
      ref={region}
    >
      <div className="absolute inset-0 -z-1 opacity-[0.87]" aria-hidden="true">
        {closingWashLayers.map((layerClassName, layer) => (
          <div className={layerClassName} key={layerClassName}>
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={asset(`closing-wash-${layer + 1}-phone.webp`)}
              />
              <ImageAsset
                file={`closing-wash-${layer + 1}.webp`}
                className="absolute -top-1/4 -left-1/4 h-[150%] w-[150%] max-w-none [filter:var(--art-tint)] max-[767px]:-top-[40%] max-[767px]:-left-[40%] max-[767px]:h-[180%] max-[767px]:w-[180%]"
              />
            </picture>
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none max-[767px]:absolute max-[767px]:-z-1 max-[767px]:inset-x-0 max-[767px]:bottom-0 max-[767px]:h-64 max-[767px]:bg-[linear-gradient(to_top,var(--color-accent-deep),rgb(var(--accent-deep-rgb)/92%)_70%,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[58.74px] left-1/2 -z-2 aspect-square w-[815.156px] max-w-none rounded-full [border:clamp(24px,6vw,80px)_solid_rgb(var(--surface-rgb)/36%)] [transform:translate(-50%,var(--mark-offset,0%))_rotate(var(--mark-rotation,0deg))] max-[767px]:top-[224.01px] max-[767px]:w-[505.39px]"
        aria-hidden="true"
      />
      <section className="mx-auto max-w-3xl p-16 max-[991px]:p-10 max-[767px]:px-0 max-[767px]:py-6">
        <h2 className="text-wrap">See who’s on your campus</h2>
        <p className="mx-auto mt-6 mb-8 max-[767px]:mt-3">
          Simetry is a dating app concept for university students. Take a look
          at how an introduction could go from a shared interest to a coffee
          after class.
        </p>
        <PreviewActions />
      </section>
      <SiteFooter />
    </div>
  );
}
