import type { AdmissionStep } from "@/content/types";

export function VerticalStepTimeline({ steps }: { steps: AdmissionStep[] }) {
  return (
    <ol className="relative mx-auto max-w-3xl border-l border-border pl-8 sm:pl-10">
      {steps.map((s) => (
        <li key={s.step} className="relative pb-stack-xl last:pb-0">
          <span
            className="absolute -left-8 top-1 flex size-8 items-center justify-center rounded-full border-2 border-teal-600 bg-surface-elevated font-serif text-sm font-semibold text-teal-700 sm:-left-10 sm:size-9 sm:text-base"
            aria-hidden
          >
            {s.step}
          </span>
          <span className="sr-only">
            Step {s.step}: {s.title}
          </span>
          <h3 className="font-serif text-xl font-semibold text-navy-950">
            {s.title}
          </h3>
          <p className="ds-body mt-stack-sm max-w-prose text-gray-700">
            {s.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
