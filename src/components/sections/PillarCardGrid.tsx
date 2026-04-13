import { Card } from "@/components/ui/Card";

export type PillarCardItem = {
  title: string;
  description: string;
  meta?: string;
};

export function PillarCardGrid({
  items,
  columns = 3,
}: {
  items: PillarCardItem[];
  columns?: 2 | 3;
}) {
  const col =
    columns === 2
      ? "md:grid-cols-2"
      : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid min-w-0 gap-stack-lg sm:gap-stack-xl ${col}`}>
      {items.map((item) => (
        <li key={item.title} className="min-w-0">
          <Card variant="outlined" className="ds-surface-lift h-full p-6 sm:p-7">
            {item.meta && (
              <p className="mb-stack-sm text-xs font-semibold uppercase tracking-wide text-teal-700">
                {item.meta}
              </p>
            )}
            <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-navy-950">
              {item.title}
            </h3>
            <p className="ds-body mt-stack-md text-gray-700">{item.description}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
