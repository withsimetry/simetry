import { CampusAvailability } from "./campus-availability";
import {
  Activities,
  Closing,
  Features,
  HeroImage,
  IdeaWash,
  Intro,
  Navigation,
  PreviewActions,
  Problem,
  Social,
  Steps,
} from "./sections";

export default function Home() {
  return (
    <>
      <Intro />
      <Navigation />
      <main>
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
              Simetry is a dating app concept for university students. Meet
              people who get campus life, find something in common, and start
              with a hello.
            </p>
            <PreviewActions />
          </div>
        </section>
        <div
          className="relative isolate overflow-hidden bg-canvas"
          id="the-idea"
        >
          <IdeaWash />
          <Problem />
          <Activities />
        </div>
        <Steps />
        <Social />
        <Features />
        <CampusAvailability />
      </main>
      <Closing />
    </>
  );
}
