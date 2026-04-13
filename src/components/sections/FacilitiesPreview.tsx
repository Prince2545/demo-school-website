import { Section } from "@/components/ui/Section";
import { ContentCard } from "@/components/ui/ContentCard";
import type { Facility } from "@/content/types";

export function FacilitiesPreview({
  eyebrow,
  title,
  description,
  facilities,
}: {
  eyebrow: string;
  title: string;
  description: string;
  facilities: Facility[];
}) {
  return (
    <Section variant="default" eyebrow={eyebrow} title={title} description={description}>
      <ul className="grid min-w-0 gap-stack-xl md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((f) => (
          <li key={f.id} className="min-w-0">
            <ContentCard
              title={f.title}
              excerpt={f.description}
              href="/facilities"
              meta={f.category}
              image={f.image}
              imageAlt={f.imageAlt}
              imageScrollAmbient
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
