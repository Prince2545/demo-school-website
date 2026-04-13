import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatBand } from "@/components/sections/StatBand";
import { SchoolIntro } from "@/components/sections/SchoolIntro";
import { AcademicsPreview } from "@/components/sections/AcademicsPreview";
import { AdmissionsStepsPreview } from "@/components/sections/AdmissionsStepsPreview";
import { FacilitiesPreview } from "@/components/sections/FacilitiesPreview";
import { AchievementsTestimonials } from "@/components/sections/AchievementsTestimonials";
import { NewsPreview } from "@/components/sections/NewsPreview";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { CTASection } from "@/components/sections/CTASection";
import {
  homeHero,
  homeStats,
  homeIntro,
  homeAcademicsPreview,
  homeAcademicsFeatures,
  homeAdmissionsPreview,
  homeFacilitiesPreview,
  homeAchievementsTestimonials,
  homeNewsPreview,
  homeGalleryPreview,
  homeContactCta,
  homeTestimonials,
} from "@/content/home";
import { admissionSteps } from "@/content/admissions";
import { facilities } from "@/content/facilities";
import { achievementStats } from "@/content/achievements";
import { newsItems } from "@/content/events";
import { galleryImages } from "@/content/gallery";
import { siteConfig } from "@/content/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
};

const homeFacilities = facilities.slice(0, 3);
const homeAchievementStats = achievementStats.slice(0, 3);
const homeNews = newsItems.slice(0, 3);
const homeGallery = galleryImages.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={homeHero.eyebrow}
        title={homeHero.title}
        subtitle={homeHero.subtitle}
        image={homeHero.image}
        imageAlt={homeHero.imageAlt}
        primaryCta={homeHero.primaryCta}
        secondaryCta={homeHero.secondaryCta}
        priorityImage
      />
      <StatBand stats={homeStats} />
      <SchoolIntro content={homeIntro} />
      <AcademicsPreview
        eyebrow={homeAcademicsPreview.eyebrow}
        title={homeAcademicsPreview.title}
        description={homeAcademicsPreview.description}
        features={homeAcademicsFeatures}
      />
      <AdmissionsStepsPreview
        eyebrow={homeAdmissionsPreview.eyebrow}
        title={homeAdmissionsPreview.title}
        description={homeAdmissionsPreview.description}
        steps={admissionSteps}
        primaryCta={homeAdmissionsPreview.primaryCta}
        secondaryCta={homeAdmissionsPreview.secondaryCta}
      />
      <FacilitiesPreview
        eyebrow={homeFacilitiesPreview.eyebrow}
        title={homeFacilitiesPreview.title}
        description={homeFacilitiesPreview.description}
        facilities={homeFacilities}
      />
      <AchievementsTestimonials
        eyebrow={homeAchievementsTestimonials.eyebrow}
        title={homeAchievementsTestimonials.title}
        description={homeAchievementsTestimonials.description}
        stats={homeAchievementStats}
        testimonials={homeTestimonials}
      />
      <NewsPreview
        eyebrow={homeNewsPreview.eyebrow}
        title={homeNewsPreview.title}
        description={homeNewsPreview.description}
        items={homeNews}
      />
      <GalleryPreview
        eyebrow={homeGalleryPreview.eyebrow}
        title={homeGalleryPreview.title}
        description={homeGalleryPreview.description}
        images={homeGallery}
      />
      <CTASection
        title={homeContactCta.title}
        description={homeContactCta.description}
        primaryHref={homeContactCta.primaryHref}
        primaryLabel={homeContactCta.primaryLabel}
        secondaryHref={homeContactCta.secondaryHref}
        secondaryLabel={homeContactCta.secondaryLabel}
      />
    </>
  );
}
