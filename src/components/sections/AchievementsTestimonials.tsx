import { Section } from "@/components/ui/Section";
import { StatRow } from "./StatRow";
import { TestimonialGrid } from "./TestimonialGrid";
import type { Stat, Testimonial } from "@/content/types";

export function AchievementsTestimonials({
  eyebrow,
  title,
  description,
  stats,
  testimonials,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  stats: Stat[];
  testimonials: Testimonial[];
}) {
  return (
    <Section variant="muted" eyebrow={eyebrow} title={title} description={description}>
      <div className="rounded-card border border-border bg-surface-elevated p-stack-lg shadow-card sm:p-stack-xl">
        <StatRow stats={stats} columns={3} align="center" />
      </div>
      <div className="mt-stack-xl min-w-0">
        <TestimonialGrid items={testimonials} />
      </div>
    </Section>
  );
}
