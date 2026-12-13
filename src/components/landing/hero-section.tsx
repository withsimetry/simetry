import { ImageAsset } from "@/components/common/image-asset";
import { PreviewActions } from "@/components/landing/preview-actions";
import { asset } from "@/lib/assets";

function HeroImage() {
  return (
    <>
      <picture className="absolute inset-x-0 top-0 -z-2 h-[120%]">
        <source media="(max-width: 767px)" srcSet={asset("hero-mobile.webp")} />
        <ImageAsset
          file="hero-bg.webp"
          className="h-full w-full object-cover"
          eager
        />
      </picture>
      <div className="hero-leak absolute inset-0 -z-1 pointer-events-none top" />
      <div className="hero-leak absolute inset-0 -z-1 pointer-events-none warm" />
    </>
  );
}

export function HeroSection() {
  return (
    <section
      className="relative isolate h-svh min-h-[550px] overflow-hidden px-[var(--gutter)] pt-[104px] pb-[var(--section-space)] text-center"
      id="top"
    >
      <HeroImage />
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-[84px] leading-[1.1] tracking-[-0.04em] text-balance max-[991px]:text-[52px] max-[767px]:mb-3 max-[767px]:text-[40px] max-[767px]:tracking-[-0.03em]">
          Meet someone on your campus
        </h1>
        <p className="mx-auto mb-8 max-w-[720px]">
          Simetry is a dating app concept for university students. Meet people
          who get campus life, find something in common, and start with a hello.
        </p>
        <PreviewActions />
      </div>
    </section>
  );
}
