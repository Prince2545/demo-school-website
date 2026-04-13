import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTASection } from "@/components/sections/CTASection";
import { ContentCard } from "@/components/ui/ContentCard";
import {
  facilitiesHero,
  facilityProgramFeatures,
  facilities,
} from "@/content/facilities";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Libraries, labs, arts venues, and athletics spaces at Meridian Academy (demo).",
};

export default function FacilitiesPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={facilitiesHero.eyebrow}
        title={facilitiesHero.title}
        subtitle={facilitiesHero.subtitle}
      />
      <Section
        variant="muted"
        eyebrow="How we operate"
        title="Facilities aren’t a backdrop—they’re part of pedagogy."
        description="From circulation patterns to acoustics, our spaces are tuned so students can focus deeply and collaborate generously."
      >
        <FeatureGrid features={facilityProgramFeatures} columns={3} />
      </Section>
      <Section
        variant="default"
        eyebrow="Signature spaces"
        title="Places students return to all week."
      >
        <ul className="grid min-w-0 gap-stack-lg sm:gap-stack-xl md:grid-cols-2">
          {facilities.map((f) => (
            <li key={f.id} className="min-w-0">
              <ContentCard
                title={f.title}
                excerpt={f.description}
                href="/contact"
                linkLabel="Ask about this space"
                meta={f.category}
                image={f.image}
                imageAlt={f.imageAlt}
                imageScrollAmbient
              />
            </li>
          ))}
        </ul>
      </Section>
      <CTASection
        title="Tour the spaces that shape our days."
        description="Guides include student ambassadors and facilities staff who can speak to how rooms are actually used."
        primaryHref="/contact"
        primaryLabel="Request a tour"
        secondaryHref="/gallery"
        secondaryLabel="View gallery"
      />
    </>
  );
}
