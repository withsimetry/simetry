"use client";

import { useEffect, useState } from "react";
import { BackgroundVideo } from "@/components/common/background-video";
import { CommonGround } from "@/components/landing/common-ground";
import { useVisibility } from "@/hooks/use-visibility";

export function SocialSection() {
  const [section, visible] = useVisibility<HTMLElement>();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] max-[767px]:px-0"
      ref={section}
    >
      <div className="relative isolate mx-auto aspect-[8/5] max-w-7xl overflow-hidden rounded-[32px] bg-surface-dark text-foreground-on-dark before:absolute before:inset-0 before:-z-1 before:content-[''] before:[background:linear-gradient(rgb(var(--photo-scrim-rgb)/55%)_0%_30%,rgb(var(--photo-scrim-rgb)/0%)_55%)] after:absolute after:inset-0 after:-z-2 after:pointer-events-none after:content-[''] after:[background:radial-gradient(80%_128%_at_50%_100%,rgb(var(--photo-scrim-rgb)/0%)_50%,rgb(var(--photo-scrim-rgb)/50%)_75%,rgb(var(--photo-scrim-rgb))_100%)] max-[991px]:aspect-auto max-[767px]:rounded-none max-[767px]:before:[background:linear-gradient(rgb(var(--photo-scrim-rgb)/68%)_0%_62%,rgb(var(--photo-scrim-rgb)/0%)_88%)]">
        <BackgroundVideo
          className="absolute inset-0 -z-2 h-full w-full object-cover"
          visible={visible}
          file={mobile ? "social-bg-mobile.mp4" : "social-bg.mp4"}
          poster="social-bg-poster.webp"
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,420px)] items-start gap-4 p-16 min-[992px]:h-full max-[991px]:grid-cols-1 max-[991px]:gap-7 max-[991px]:p-10 max-[767px]:gap-10 max-[767px]:p-6 max-[767px]:pt-10 max-[767px]:pb-12">
          <div>
            <h2 className="mt-[3.59375px] mb-4 text-[40px] leading-[1.12] text-wrap max-[991px]:mt-0 max-[767px]:text-[28px]">
              Something in common from the start
            </h2>
            <p className="max-w-[607.5px]">
              A shared society, a favourite café, or that lecture you both have
              on Tuesday. Simetry is designed to give students a natural reason
              to say hello.
            </p>
          </div>
          <CommonGround active={visible} />
        </div>
      </div>
    </section>
  );
}
