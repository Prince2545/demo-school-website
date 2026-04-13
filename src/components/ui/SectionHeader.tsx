import { cn } from "@/lib/cn";

export type SectionHeaderVariant = "default" | "navy";

export function SectionHeader({
  eyebrow,
  title,
  description,
  variant = "default",
  align = "start",
  ambientHeading = true,
  className,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  variant?: SectionHeaderVariant;
  align?: "start" | "center";
  /** Subtle scroll-linked scale on main title (view timeline; respects reduced motion). */
  ambientHeading?: boolean;
  className?: string;
}) {
  if (!eyebrow && !title && !description) return null;

  const isNavy = variant === "navy";

  return (
    <header
      className={cn(
        "mb-stack-xl max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "ds-eyebrow mb-stack-md",
            isNavy ? "ds-eyebrow--on-dark" : "ds-eyebrow--default",
          )}
        >
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          className={cn(
            "ds-heading-section",
            isNavy ? "text-white" : "text-navy-950",
            ambientHeading && "scroll-heading-ambient",
            ambientHeading && align === "center" && "origin-center",
          )}
        >
          {title}
        </h2>
      )}
      {description && (
        <p
          className={cn(
            "ds-body-lg mt-stack-lg max-w-2xl text-pretty",
            isNavy ? "text-gray-200" : "text-gray-700",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </header>
  );
}
