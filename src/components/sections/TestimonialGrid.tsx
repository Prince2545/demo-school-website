import type { Testimonial } from "@/content/types";

export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid min-w-0 gap-stack-lg sm:gap-stack-xl md:grid-cols-2">
      {items.map((t) => (
        <li
          key={t.name}
          className="min-w-0 ds-surface-lift rounded-card border border-border bg-surface-elevated p-8 shadow-card"
        >
          <blockquote className="font-serif text-xl leading-snug text-navy-950">
            “{t.quote}”
          </blockquote>
          <footer className="mt-6 text-sm">
            <p className="font-semibold text-navy-950">{t.name}</p>
            <p className="text-gray-700">{t.role}</p>
          </footer>
        </li>
      ))}
    </ul>
  );
}
