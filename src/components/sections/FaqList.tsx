import type { FaqItem } from "@/content/types";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border rounded-card border border-border bg-surface-elevated shadow-card">
      {items.map((faq) => (
        <details key={faq.question} className="group p-6">
          <summary className="cursor-pointer list-none rounded-lg font-semibold text-navy-950 outline-none marker:content-none transition-colors hover:bg-gray-50 [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50">
            <span className="flex min-h-11 items-start justify-between gap-4 py-1">
              <span className="min-w-0 flex-1 text-pretty">{faq.question}</span>
              <span
                className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-pill border border-border text-royal-700 transition group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
