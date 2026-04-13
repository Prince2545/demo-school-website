import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PillarCardGrid } from "@/components/sections/PillarCardGrid";
import { CTASection } from "@/components/sections/CTASection";
import {
  academicsHero,
  academicPillarFeatures,
  academicLevels,
  facultyStandards,
  academicsSpotlight,
} from "@/content/academics";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Curriculum overview, divisional programs, and assessment philosophy at Meridian Academy.",
};

const levelCards = academicLevels.map((level) => ({
  title: level.title,
  description: level.description,
  meta: level.ages,
}));

export default function AcademicsPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={academicsHero.eyebrow}
        title={academicsHero.title}
        subtitle={academicsHero.subtitle}
      />
      <Section
        variant="muted"
        eyebrow="Program pillars"
        title="What every student experiences—regardless of pathway."
        description="Shared habits of mind anchor electives and advanced work so students can explore without losing coherence."
      >
        <FeatureGrid features={academicPillarFeatures} columns={3} />
      </Section>
      <Section
        variant="default"
        eyebrow="By division"
        title="Age-appropriate challenge with shared standards."
        description="Each division has its own tone and pace—held together by common rubrics and writing expectations."
      >
        <PillarCardGrid items={levelCards} />
      </Section>
      <Section variant="muted" title="Curriculum transparency" description={academicsSpotlight}>
        <p className="prose-width ds-body-lg text-gray-700">{facultyStandards}</p>
      </Section>
      <CTASection
        title="See academics in action."
        description="Observe classes, review curriculum maps, and meet department chairs on a focused visit day."
        primaryHref="/contact"
        primaryLabel="Arrange a visit"
        secondaryHref="/admissions"
        secondaryLabel="Admissions"
      />
    </>
  );
}
