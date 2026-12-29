import type { Metadata } from "next";
import { JsonLd } from "@/components/common/json-ld";
import { ActivitiesSection } from "@/components/landing/activities-section";
import { CampusAvailabilitySection } from "@/components/landing/campus-availability-section";
import { ClosingSection } from "@/components/landing/closing-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { IntroLoader } from "@/components/landing/intro-loader";
import { MatchSection } from "@/components/landing/match/match-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { QuestionsSection } from "@/components/landing/questions-section";
import { SocialSection } from "@/components/landing/social-section";
import { StepsSection } from "@/components/landing/steps-section";
import { SiteHeader } from "@/components/layout/site-header";
import { campusCountries } from "@/data/campuses";
import { waitlistOpen } from "@/data/waitlist";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/page-metadata";
import { homeData } from "@/lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return pageMetadata({
    locale: await getLocale(),
    path: "/",
    title: meta.title,
    description: meta.description,
    imageAlt: meta.shareImageAlt,
  });
}

export default async function HomePage() {
  const { meta } = await getDictionary();
  const countries = await campusCountries();
  return (
    <>
      <JsonLd
        data={homeData({
          locale: await getLocale(),
          path: "/",
          title: meta.title,
          description: meta.description,
        })}
      />
      <IntroLoader />
      <SiteHeader />
      <main>
        <HeroSection />
        <div className="relative isolate overflow-hidden" id="the-idea">
          <ProblemSection />
        </div>
        <StepsSection />
        <SocialSection />
        <FeaturesSection />
        <div className="relative isolate overflow-hidden">
          <ActivitiesSection />
        </div>
        <CampusAvailabilitySection
          countries={countries}
          waitlist={waitlistOpen}
        />
        <MatchSection />
        <QuestionsSection
          campusCount={countries.reduce(
            (count, { universities }) => count + universities.length,
            0,
          )}
          waitlist={waitlistOpen}
        />
      </main>
      <ClosingSection />
    </>
  );
}
