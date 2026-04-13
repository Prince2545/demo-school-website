import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function CTASection({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <Section
      variant="navy"
      headerAlign="center"
      title={title}
      description={description}
      containerClassName="text-center"
    >
      <div className="flex flex-col items-stretch gap-stack-md sm:flex-row sm:items-center sm:justify-center">
        <Button href={primaryHref} variant="inverseGold" size="lg">
          {primaryLabel}
        </Button>
        {secondaryHref && secondaryLabel && (
          <Button href={secondaryHref} variant="inverseGhost" size="lg">
            {secondaryLabel}
          </Button>
        )}
      </div>
    </Section>
  );
}
