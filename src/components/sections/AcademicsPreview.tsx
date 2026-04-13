import { Section } from "@/components/ui/Section";
import { FeatureGrid } from "./FeatureGrid";
import type { Feature } from "@/content/types";

export function AcademicsPreview({
  eyebrow,
  title,
  description,
  features,
}: {
  eyebrow: string;
  title: string;
  description: string;
  features: Feature[];
}) {
  return (
    <Section variant="default" eyebrow={eyebrow} title={title} description={description}>
      <FeatureGrid features={features} columns={2} />
    </Section>
  );
}
