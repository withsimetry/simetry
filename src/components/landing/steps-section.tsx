"use client";

import { useState } from "react";
import { ImageAsset, ResponsiveImage } from "@/components/common/image-asset";

const steps = [
  {
    image: "add-your-actions.webp",
    alt: "Phone mockup showing the empty My Actions screen.",
    title: "Make it yours",
    description:
      "Show your campus, interests and what you’d actually like to do on a first date.",
  },
  {
    image: "pick-one-moment.webp",
    alt: "Phone mockup showing a list of saved activities.",
    title: "Meet someone on campus",
    description:
      "Discover students with something in common, from societies to favourite study spots.",
  },
  {
    image: "start-small-session.webp",
    alt: "Phone mockup showing a running timer.",
    title: "Say hi when you both match",
    description:
      "Start with a shared interest, then see if you’d like to meet.",
  },
] as const;

export function StepsSection() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)]"
      id="how-it-works"
    >
      <div className="mx-auto grid max-w-[1112px] grid-cols-[1fr_minmax(0,520px)] grid-rows-[auto_1fr] gap-x-14 max-[991px]:flex max-[991px]:flex-col">
        <h2 className="col-start-1 row-start-1 text-wrap">
          From campus to first date
        </h2>
        <div
          className="col-start-1 row-start-2 min-h-[347px] w-[min(100%,480px)] self-end max-[991px]:mt-8 max-[991px]:w-full max-[991px]:self-stretch min-[768px]:max-[991px]:mt-12 min-[768px]:max-[991px]:min-h-[320px] min-[768px]:max-[991px]:pb-0 max-[767px]:min-h-[330px]"
          role="tablist"
          aria-label="How it works"
        >
          {steps.map(({ title, description }, index) => (
            <button
              key={title}
              type="button"
              id={`step-tab-${index + 1}`}
              role="tab"
              aria-selected={active === index}
              aria-controls={`step-panel-${index + 1}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className="group relative block w-full px-0 pt-6 pb-[31px] text-left text-foreground-muted [border-bottom:var(--glass-line)] aria-selected:text-foreground"
            >
              <span className="flex items-start gap-4 text-[32px] leading-[1.12] tracking-[-0.03em] max-[767px]:min-h-[30px] max-[767px]:text-2xl">
                <span className="grid h-[30px] flex-[0_0_30px] place-items-center rounded-full bg-surface-muted text-center text-[14px] leading-[30px] tracking-[-0.04em] shadow-[var(--glass-shadow)] [font-family:'Geist_Mono',monospace]">
                  0{index + 1}
                </span>
                {title}
              </span>
              <span className="grid max-h-0 overflow-hidden pl-[46px] text-[18px] leading-[27px] tracking-[-0.015em] text-foreground-secondary opacity-0 [transition:max-height_0.5s_var(--ease-roll),opacity_0.35s] group-aria-selected:max-h-40 group-aria-selected:pt-[18px] group-aria-selected:opacity-100 max-[767px]:group-aria-selected:pt-[15px]">
                {description}
              </span>
            </button>
          ))}
        </div>
        <div className="relative isolate col-start-2 row-span-2 row-start-1 aspect-[520/636] overflow-hidden rounded-[32px] border-2 border-[rgb(var(--surface-rgb)/45%)] bg-surface-muted @container max-[991px]:order-[-1] max-[991px]:mb-12 max-[991px]:w-[min(100%,416px)] max-[991px]:self-center max-[767px]:mb-10 max-[767px]:w-full">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <ImageAsset
              file="steps-wash.webp"
              className="absolute top-[128.19%] left-[105.17%] h-[168.87%] w-[337.32%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[-157.91deg] [filter:var(--art-tint)] [scale:1_-1]"
            />
            <ImageAsset
              file="steps-wash.webp"
              className="absolute top-[23.79%] left-[166.17%] h-[168.87%] w-[337.32%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[22.91deg] [filter:var(--art-tint)]"
            />
          </div>
          {steps.map(({ title, image, alt }, index) => (
            <div
              key={title}
              className="absolute inset-0 grid place-items-center opacity-0 transition-opacity [transition-duration:var(--step-crossfade)] data-[active=true]:opacity-100"
              role="tabpanel"
              id={`step-panel-${index + 1}`}
              aria-labelledby={`step-tab-${index + 1}`}
              aria-hidden={active !== index}
              data-active={active === index}
            >
              <ResponsiveImage
                className="w-[83.33%] [height:calc(83.33cqw*1.224)] motion-safe:min-[768px]:animate-[phone-float_14s_ease-in-out_infinite]"
                imgClassName="block h-full w-full object-fill"
                file={image}
                alt={alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
