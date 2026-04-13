import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type HeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** When true, hero image gets priority for LCP */
  priorityImage?: boolean;
  variant?: "split" | "centered";
};

export function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  priorityImage = false,
  variant = "split",
}: HeroProps) {
  const centered = variant === "centered";

  return (
    <section
      className={cn(
        "hero-entrance relative z-0 isolate border-b border-border-strong bg-surface-inverse text-white",
        centered && "text-center",
      )}
    >
      <Container
        className={cn(
          "grid gap-stack-xl py-section-y md:grid-cols-2 md:items-center md:py-section-y-lg",
          centered && "md:grid-cols-1 md:py-section-y-lg",
        )}
      >
        <div className={cn("min-w-0", centered && "mx-auto max-w-3xl")}>
          {eyebrow && (
            <p className="hero-entrance__eyebrow ds-eyebrow ds-eyebrow--on-dark mb-stack-md">
              {eyebrow}
            </p>
          )}
          <span
            className={cn(
              "scroll-heading-ambient-hero inline-block max-w-full",
              centered && "mx-auto origin-center",
            )}
          >
            <h1 className="hero-entrance__title ds-heading-hero text-balance text-white">
              {title}
            </h1>
          </span>
          <p
            className={cn(
              "hero-entrance__subtitle ds-body-lg mt-stack-lg text-pretty text-gray-200",
              centered && "mx-auto max-w-2xl",
            )}
          >
            {subtitle}
          </p>
          {(primaryCta || secondaryCta) && (
            <div
              className={cn(
                "hero-entrance__actions mt-stack-xl flex flex-col gap-stack-md sm:flex-row sm:items-center",
                centered && "sm:justify-center",
              )}
            >
              {primaryCta && (
                <Button href={primaryCta.href} variant="inverseGold" size="lg">
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  href={secondaryCta.href}
                  variant="inverseGhost"
                  size="lg"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
        {image && imageAlt && !centered && (
          <div className="hero-entrance__media relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-card border border-border-inverse shadow-card">
            <div className="hero-entrance__media-parallax absolute inset-0">
              <div className="hero-entrance__media-inner absolute inset-0">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority={priorityImage}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
