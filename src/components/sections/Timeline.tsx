import type { TimelineItem } from "@/content/types";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="grid min-w-0 gap-stack-lg sm:gap-stack-xl">
      {items.map((item) => (
        <li
          key={item.year}
          className="ds-surface-lift rounded-card border border-border border-l-4 border-l-teal-600 bg-surface-elevated p-6 shadow-card"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-500">
            {item.year}
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold text-navy-950">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
