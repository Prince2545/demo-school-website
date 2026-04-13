import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl min-w-0 px-gutter sm:px-gutter-sm lg:px-gutter-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}
