import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { CTASection } from "@/components/sections/CTASection";
import { galleryHero, galleryPageIntro, galleryImages } from "@/content/gallery";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Campus photography from classrooms, athletics, arts, and community life at Meridian Academy.",
};

export default function GalleryPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={galleryHero.eyebrow}
        title={galleryHero.title}
        subtitle={galleryHero.subtitle}
      />
      <Section variant="muted" eyebrow="Note" title="A visual sampler—not a complete catalog.">
        <p className="prose-width ds-body-lg text-gray-700">{galleryPageIntro}</p>
      </Section>
      <Section variant="default" className="!pt-8 md:!pt-10" reveal={false}>
        <GalleryGrid images={galleryImages} />
      </Section>
      <CTASection
        title="Experience campus in person."
        description="Photos are a preview—nothing replaces the feel of a school on a busy Tuesday morning."
        primaryHref="/contact"
        primaryLabel="Schedule a visit"
        secondaryHref="/facilities"
        secondaryLabel="Facilities overview"
      />
    </>
  );
}
