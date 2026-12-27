import { ArrowDown } from "lucide-react";
import { SectionLink } from "@/components/common/section-link";
import { StoreLinks } from "@/components/common/store-links";
import { CampusLogos } from "@/components/landing/campus-logos";
import { getDictionary } from "@/i18n/server";

export async function HeroSection() {
  const { hero } = await getDictionary();
  return (
    <section
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-x-clip px-[var(--gutter)] py-24 text-center min-[992px]:h-svh min-[992px]:max-h-[1000px] min-[992px]:min-h-[580px] min-[992px]:py-0"
      id="top"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-1 h-[86%] w-[min(100%,1040px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,var(--color-accent-soft),transparent)]"
        aria-hidden="true"
      />
      <CampusLogos />
      <div className="mx-auto max-w-[720px]">
        <h1 className="mb-5 text-[clamp(44px,5.4vw,72px)] leading-[1.06] tracking-[-0.04em] text-balance max-[991px]:text-[52px] max-[767px]:mb-3 max-[767px]:text-[40px] max-[767px]:leading-[1.1] max-[767px]:tracking-[-0.03em] max-[359px]:text-[34px]">
          {hero.title}
        </h1>
        <p className="mx-auto mb-8 max-w-[460px] text-balance max-[767px]:mb-6">
          {hero.body}
        </p>
        <StoreLinks />
        <div className="mt-3 max-[479px]:mt-1">
          <SectionLink id="how-it-works">
            {hero.how}
            <ArrowDown className="size-4" aria-hidden="true" />
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
