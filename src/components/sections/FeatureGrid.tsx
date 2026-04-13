import type { Feature } from "@/content/types";
import { cn } from "@/lib/cn";

export function FeatureGrid({
  features,
  columns = 2,
}: {
  features: Feature[];
  columns?: 2 | 3 | 4;
}) {
  const gridCols =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <ul className={cn("grid min-w-0 gap-stack-lg sm:gap-stack-xl", gridCols)}>
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <li
            key={feature.title}
            className="min-w-0 ds-surface-lift rounded-card border border-border bg-surface-elevated p-6 shadow-card"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-royal-600/10 text-royal-700">
              <Icon className="h-5 w-5" aria-hidden />
            </div>
            <h3 className="mt-4 font-serif text-lg font-semibold text-navy-950">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {feature.description}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
