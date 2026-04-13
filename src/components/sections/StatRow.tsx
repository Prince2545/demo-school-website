import type { Stat } from "@/content/types";
import { cn } from "@/lib/cn";

const colClass = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
} as const;

export function StatRow({
  stats,
  columns = 4,
  align = "start",
  className,
}: {
  stats: Stat[];
  columns?: keyof typeof colClass;
  align?: "start" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <ul className={cn("grid gap-stack-lg sm:gap-stack-xl", colClass[columns], className)}>
      {stats.map((stat) => (
        <li
          key={stat.label}
          className={cn(centered ? "text-center" : "text-center sm:text-left")}
        >
          <p className="font-serif text-3xl font-semibold tracking-tight text-royal-700 sm:text-4xl">
            {stat.value}
          </p>
          <p className="mt-stack-sm text-sm font-medium leading-snug text-gray-700">
            {stat.label}
          </p>
        </li>
      ))}
    </ul>
  );
}
