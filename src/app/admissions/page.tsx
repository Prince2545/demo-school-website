import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { VerticalStepTimeline } from "@/components/sections/VerticalStepTimeline";
import { FaqList } from "@/components/sections/FaqList";
import { CTASection } from "@/components/sections/CTASection";
import {
  admissionsHero,
  admissionSteps,
  admissionKeyDates,
  admissionFaqs,
  feesSummary,
} from "@/content/admissions";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Application steps, key dates, and FAQs for Meridian Academy admissions (demo).",
};

export default function AdmissionsPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={admissionsHero.eyebrow}
        title={admissionsHero.title}
        subtitle={admissionsHero.subtitle}
      />
      <Section
        variant="muted"
        eyebrow="Process"
        title="Four milestones from curiosity to enrollment."
        description="Follow the timeline below—each step has a clear owner on our team so you always know what happens next."
      >
        <VerticalStepTimeline steps={admissionSteps} />
      </Section>
      <Section
        variant="default"
        eyebrow="Key dates"
        title="Mark your calendar."
      >
        <ul className="grid min-w-0 gap-stack-lg sm:grid-cols-2 sm:gap-stack-xl lg:grid-cols-4">
          {admissionKeyDates.map((d) => (
            <li
              key={d.label}
              className="min-w-0 rounded-lg border border-border bg-surface-elevated p-5 text-center shadow-card"
            >
              <p className="text-sm font-semibold text-navy-950">{d.label}</p>
              <p className="mt-2 font-serif text-2xl text-royal-700">{d.date}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section variant="muted" title="Tuition & aid (demo)">
        <p className="prose-width ds-body-lg text-gray-700">{feesSummary}</p>
      </Section>
      <Section variant="default" title="Frequently asked questions">
        <FaqList items={admissionFaqs} />
      </Section>
      <CTASection
        title="Start with a conversation."
        description="Our admissions office replies within two business days with tour options and application materials."
        primaryHref="/contact"
        primaryLabel="Contact admissions"
        secondaryHref="/events"
        secondaryLabel="See campus news"
      />
    </>
  );
}
