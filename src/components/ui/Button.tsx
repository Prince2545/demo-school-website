import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "border-transparent bg-royal-600 text-white shadow-card hover:bg-royal-700 active:bg-royal-700 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
  secondary:
    "border-2 border-border bg-surface-elevated text-navy-950 shadow-xs hover:border-royal-600/40 hover:text-royal-700 active:border-royal-600/50 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50",
  inverseGold:
    "border-transparent bg-gold-500 text-navy-950 shadow-card hover:bg-gold-400 active:bg-gold-500 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950",
  inverseGhost:
    "border-2 border-border-inverse bg-transparent text-white hover:border-white hover:bg-white/10 active:bg-white/15 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950",
  ghost:
    "border-transparent text-navy-950 hover:bg-navy-950/5 active:bg-navy-950/10 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50",
  link: "border-transparent p-0 h-auto min-h-0 text-royal-700 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
} as const;

const sizes = {
  md: "ds-button-text inline-flex min-h-11 touch-manipulation items-center justify-center rounded-button px-5 text-sm transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-out motion-safe:active:scale-[0.98]",
  sm: "ds-button-text inline-flex min-h-11 touch-manipulation items-center justify-center rounded-button px-4 text-sm transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-out motion-safe:active:scale-[0.98]",
  lg: "ds-button-text inline-flex min-h-12 touch-manipulation items-center justify-center rounded-button px-6 text-base transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-out motion-safe:active:scale-[0.98]",
} as const;

type ButtonOwnProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = ButtonOwnProps &
  Omit<ComponentProps<"button">, keyof ButtonOwnProps>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(
    "focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
    variant !== "link" && sizes[size],
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(props as Omit<ComponentProps<typeof Link>, "href" | "className" | "children">)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
