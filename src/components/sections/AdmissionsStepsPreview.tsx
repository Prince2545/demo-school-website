import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { AdmissionStep } from "@/content/types";

export function AdmissionsStepsPreview({
  eyebrow,
  title,
  description,
  steps,
  primaryCta,
  secondaryCta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  steps: AdmissionStep[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <Section variant="muted" eyebrow={eyebrow} title={title} description={description}>
      <ol className="grid min-w-0 gap-stack-md sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.step}>
            <Card variant="outlined" className="h-full p-5 sm:p-6">
              <p className="ds-eyebrow text-gold-500">Step {s.step}</p>
              <p className="mt-stack-sm font-serif text-lg font-semibold text-navy-950">
                {s.title}
              </p>
              <p className="ds-body mt-stack-sm text-gray-700">{s.description}</p>
            </Card>
          </li>
        ))}
      </ol>
      <div className="mt-stack-xl flex min-w-0 flex-col gap-stack-md sm:flex-row sm:flex-wrap sm:items-center">
        <Button href={primaryCta.href} size="lg">
          {primaryCta.label}
        </Button>
        {secondaryCta && (
          <Button href={secondaryCta.href} variant="secondary" size="lg">
            {secondaryCta.label}
          </Button>
        )}
      </div>
    </Section>
  );
}
