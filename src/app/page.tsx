import { ActivitiesSection } from "@/components/landing/activities-section";
import { CampusAvailabilitySection } from "@/components/landing/campus-availability-section";
import { ClosingSection } from "@/components/landing/closing-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { IdeaWash } from "@/components/landing/idea-wash";
import { IntroLoader } from "@/components/landing/intro-loader";
import { ProblemSection } from "@/components/landing/problem-section";
import { SocialSection } from "@/components/landing/social-section";
import { StepsSection } from "@/components/landing/steps-section";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <>
      <IntroLoader />
      <SiteHeader />
      <main>
        <HeroSection />
        <div
          className="relative isolate overflow-hidden bg-canvas"
          id="the-idea"
        >
          <IdeaWash />
          <ProblemSection />
          <ActivitiesSection />
        </div>
        <StepsSection />
        <SocialSection />
        <FeaturesSection />
        <CampusAvailabilitySection />
      </main>
      <ClosingSection />
    </>
  );
}
