import { cn } from "@/lib/cn";

const variants = {
  elevated:
    "ds-surface-lift border border-border bg-surface-elevated shadow-card",
  outlined: "ds-surface-lift border border-border bg-surface-elevated shadow-xs",
  flat: "border border-transparent bg-surface-elevated",
  ghost: "border border-transparent bg-transparent",
} as const;

export function Card({
  variant = "elevated",
  className,
  children,
}: {
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-card transition-shadow duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}
