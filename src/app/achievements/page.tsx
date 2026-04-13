import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { StatBand } from "@/components/sections/StatBand";
import { PillarCardGrid } from "@/components/sections/PillarCardGrid";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { CTASection } from "@/components/sections/CTASection";
import {
  achievementsHero,
  achievementStats,
  achievementsList,
  alumniHighlights,
  achievementsTestimonials,
} from "@/content/achievements";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Awards, competitions, and community outcomes at Meridian Academy (demo).",
};

const highlightCards = achievementsList.map((a) => ({
  title: a.title,
  description: a.description,
}));

export default function AchievementsPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={achievementsHero.eyebrow}
        title={achievementsHero.title}
        subtitle={achievementsHero.subtitle}
      />
      <StatBand stats={achievementStats} />
      <Section
        variant="muted"
        eyebrow="Highlights"
        title="Where ambition meets teamwork."
        description="A sample of programs that blend external benchmarks with internal habits—communication, revision, and care for teammates."
      >
        <PillarCardGrid items={highlightCards} columns={2} />
      </Section>
      <Section
        variant="default"
        eyebrow="Voices"
        title="Students and alumni on what “achievement” feels like."
      >
        <TestimonialGrid items={achievementsTestimonials} />
      </Section>
      <Section variant="muted" title="Alumni pathways">
        <p className="prose-width ds-body-lg text-gray-700">{alumniHighlights}</p>
      </Section>
      <CTASection
        title="Celebrate with us on campus."
        description="Follow events and student spotlights throughout the year."
        primaryHref="/events"
        primaryLabel="Events & news"
        secondaryHref="/contact"
        secondaryLabel="Contact"
      />
    </>
  );
}
