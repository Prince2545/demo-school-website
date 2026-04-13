import { cn } from "@/lib/cn";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "./Container";
import { SectionHeader, type SectionHeaderVariant } from "./SectionHeader";

const backgrounds = {
  default: "bg-surface-page",
  muted: "bg-surface-elevated",
  navy: "bg-surface-inverse text-white",
} as const;

export function Section({
  id,
  eyebrow,
  title,
  description,
  variant = "default",
  headerAlign = "start",
  className,
  containerClassName,
  reveal = true,
  ambientHeading = true,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  variant?: keyof typeof backgrounds;
  headerAlign?: "start" | "center";
  className?: string;
  containerClassName?: string;
  /** Subtle scroll-in motion for header + body (respects reduced-motion). */
  reveal?: boolean;
  /** Subtle scroll-linked heading emphasis (CSS view timeline). */
  ambientHeading?: boolean;
  children: React.ReactNode;
}) {
  const headerVariant: SectionHeaderVariant =
    variant === "navy" ? "navy" : "default";

  return (
    <section
      id={id}
      className={cn(
        "py-section-y md:py-section-y-lg",
        backgrounds[variant],
        className,
      )}
    >
      <Container className={containerClassName}>
        {reveal ? (
          <ScrollReveal>
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
              variant={headerVariant}
              align={headerAlign}
              ambientHeading={ambientHeading}
            />
            {children}
          </ScrollReveal>
        ) : (
          <>
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              description={description}
              variant={headerVariant}
              align={headerAlign}
              ambientHeading={ambientHeading}
            />
            {children}
          </>
        )}
      </Container>
    </section>
  );
}
