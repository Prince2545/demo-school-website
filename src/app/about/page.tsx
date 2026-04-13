import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/sections/Timeline";
import { PillarCardGrid } from "@/components/sections/PillarCardGrid";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { CTASection } from "@/components/sections/CTASection";
import {
  aboutHero,
  aboutMission,
  aboutVision,
  aboutTimeline,
  aboutValues,
  aboutTestimonials,
  leadershipMessage,
} from "@/content/about";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mission, vision, history, and values of Meridian Academy—a modern independent school demo.",
};

const valueCards = aboutValues.map((v) => ({
  title: v.title,
  description: v.description,
}));

export default function AboutPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        subtitle={aboutHero.subtitle}
      />
      <Section variant="muted" eyebrow="Purpose" title={aboutMission.title}>
        <p className="prose-width ds-body-lg text-gray-700">{aboutMission.body}</p>
      </Section>
      <Section variant="default" eyebrow="Direction" title={aboutVision.title}>
        <p className="prose-width ds-body-lg text-gray-700">{aboutVision.body}</p>
      </Section>
      <Section
        variant="muted"
        eyebrow="History"
        title="Built in chapters—never rushed."
        description="Three decades of steady investment in people, programs, and place."
      >
        <Timeline items={aboutTimeline} />
      </Section>
      <Section
        variant="default"
        eyebrow="Values"
        title="What we practice in hallways—not just on posters."
      >
        <PillarCardGrid items={valueCards} />
      </Section>
      <Section
        variant="muted"
        eyebrow="Community"
        title="Families who chose Meridian for the long arc."
        description="Short reflections from parents and students—shared with permission."
      >
        <TestimonialGrid items={aboutTestimonials} />
      </Section>
      <Section variant="navy" title={leadershipMessage.title}>
        <blockquote className="max-w-3xl font-serif text-2xl leading-snug text-white">
          “{leadershipMessage.quote}”
        </blockquote>
        <footer className="mt-stack-lg text-sm text-gray-200">
          <p className="font-semibold text-white">{leadershipMessage.name}</p>
          <p>{leadershipMessage.role}</p>
        </footer>
      </Section>
      <CTASection
        title="Ready to meet our community?"
        description="We host small-group tours each month with time for Q&A with faculty and students."
        primaryHref="/contact"
        primaryLabel="Book a tour"
        secondaryHref="/academics"
        secondaryLabel="Explore academics"
      />
    </>
  );
}
