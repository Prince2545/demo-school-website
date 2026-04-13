import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { ContentCard } from "@/components/ui/ContentCard";
import { CTASection } from "@/components/sections/CTASection";
import { eventsHero, eventsPageIntro, newsItems } from "@/content/events";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Events & News",
  description:
    "Campus news, arts features, STEM highlights, and community stories from Meridian Academy.",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  }).format(new Date(iso));
}

export default function EventsPage() {
  return (
    <>
      <Hero
        variant="centered"
        eyebrow={eventsHero.eyebrow}
        title={eventsHero.title}
        subtitle={eventsHero.subtitle}
      />
      <Section variant="muted" eyebrow="Editorial" title="What you’ll find here.">
        <p className="prose-width ds-body-lg text-gray-700">{eventsPageIntro}</p>
      </Section>
      <Section variant="default" eyebrow="Recent" title="Stories from campus.">
        <ul className="grid min-w-0 gap-stack-lg sm:gap-stack-xl md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <li key={item.slug} className="min-w-0">
              <ContentCard
                title={item.title}
                excerpt={item.excerpt}
                href={`/events/${item.slug}`}
                meta={`${item.category} · ${formatDate(item.date)}`}
                image={item.coverImage}
                imageAlt={item.coverAlt}
                imageScrollAmbient
              />
            </li>
          ))}
        </ul>
      </Section>
      <CTASection
        title="Want this in your inbox?"
        description="Demo site: in production you would embed a newsletter form or link to a subscriber center."
        primaryHref="/contact"
        primaryLabel="Contact communications"
        secondaryHref="/gallery"
        secondaryLabel="Browse gallery"
      />
    </>
  );
}
