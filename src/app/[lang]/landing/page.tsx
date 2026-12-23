import type { Metadata } from "next";
import { ActivitiesSection } from "@/components/landing/activities-section";
import { CampusAvailabilitySection } from "@/components/landing/campus-availability-section";
import { ClosingSection } from "@/components/landing/closing-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { IntroLoader } from "@/components/landing/intro-loader";
import { MatchSection } from "@/components/landing/match/match-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { SocialSection } from "@/components/landing/social-section";
import { StepsSection } from "@/components/landing/steps-section";
import { SiteHeader } from "@/components/layout/site-header";
import { alternates } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

// The same page as the home page, which search engines should keep.
export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates(await getLocale(), "/") };
}

export default function LandingPage() {
  return (
    <>
      <IntroLoader />
      <SiteHeader />
      <main>
        <HeroSection />
        <div className="relative isolate overflow-hidden" id="the-idea">
          <ProblemSection />
          <ActivitiesSection />
        </div>
        <StepsSection />
        <SocialSection />
        <FeaturesSection />
        <CampusAvailabilitySection />
        <MatchSection />
      </main>
      <ClosingSection />
    </>
  );
}
