import {
  Activities,
  Closing,
  DownloadButtons,
  Features,
  HeroImage,
  IdeaWash,
  Intro,
  Navigation,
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
          className="hero relative isolate h-svh min-h-[550px] overflow-hidden text-center"
          id="top"
        >
          <HeroImage />
          <div className="hero-content mx-auto max-w-3xl">
            <h1>Make time for things worth doing</h1>
            <p>
              A simple app for you and your friends to help you do more
              activities in your life that you actually enjoy.
            </p>
            <DownloadButtons />
          </div>
        </section>
        <div className="idea relative isolate overflow-hidden" id="the-idea">
          <IdeaWash />
          <Problem />
          <Activities />
        </div>
        <Steps />
        <Social />
        <Features />
      </main>
      <Closing />
    </>
  );
}
