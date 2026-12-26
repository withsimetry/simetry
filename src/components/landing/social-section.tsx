"use client";

import { CommonGround } from "@/components/landing/common-ground";
import { useVisibility } from "@/hooks/use-visibility";
import { useI18n } from "@/i18n/client";

export function SocialSection() {
  const words = useI18n().t.social;
  const [section, visible] = useVisibility<HTMLElement>();

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] max-[767px]:px-0"
      ref={section}
    >
      {/* From 992px the words sit under the two faces; below that the photo
          has its own block above them. */}
      <div className="relative isolate mx-auto aspect-[8/5] max-w-7xl overflow-hidden rounded-[32px] bg-surface-dark text-foreground-on-dark max-[991px]:aspect-auto max-[767px]:rounded-none">
        <div className="absolute inset-0 -z-1 after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(to_right,rgb(var(--photo-scrim-rgb)/78%)_0%,rgb(var(--photo-scrim-rgb)/55%)_36%,rgb(var(--photo-scrim-rgb)/0%)_60%),linear-gradient(to_top,rgb(var(--photo-scrim-rgb)/60%)_0%,rgb(var(--photo-scrim-rgb)/0%)_40%)] max-[991px]:relative max-[991px]:z-0 max-[991px]:aspect-[4/3] max-[991px]:after:[background:linear-gradient(to_top,rgb(var(--photo-scrim-rgb))_0%,rgb(var(--photo-scrim-rgb)/0%)_32%)]">
          <picture>
            <source
              media="(max-width: 991px)"
              srcSet="/good-times/social-chat-mobile.webp"
            />
            <img
              className="h-full w-full object-cover object-top"
              src="/good-times/social-chat.webp"
              alt={words.photoAlt}
              loading="lazy"
              draggable={false}
            />
          </picture>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,420px)] items-end gap-4 p-16 min-[992px]:h-full max-[1199px]:grid-cols-[minmax(0,1fr)_minmax(0,360px)] max-[1199px]:p-10 max-[991px]:grid-cols-1 max-[991px]:gap-7 max-[991px]:pt-2 max-[767px]:p-6 max-[767px]:pt-1 max-[767px]:pb-12">
          <div className="min-[992px]:self-center">
            <h2 className="mt-0 mb-5 text-[56px] leading-[1.08] text-balance max-[1199px]:text-[40px] max-[991px]:text-[32px] max-[767px]:text-[28px]">
              {words.title}
            </h2>
            <p className="m-0 max-w-[500px] min-[1200px]:text-xl max-[991px]:max-w-[607.5px]">
              {words.body}
            </p>
          </div>
          <CommonGround active={visible} />
        </div>
      </div>
    </section>
  );
}
