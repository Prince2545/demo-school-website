"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Optional delay for staggered groups (ms). */
  delayMs?: number;
};

function isNearViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  return rect.top < vh * 0.92;
}

export function ScrollReveal({ children, className, delayMs = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let io: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setVisible(true);
        return;
      }
      if (isNearViewport(el)) {
        setVisible(true);
        return;
      }
      io = new IntersectionObserver(
        (entries) => {
          const hit = entries.some((e) => e.isIntersecting);
          if (hit) {
            setVisible(true);
            io?.disconnect();
            io = null;
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -6% 0px" },
      );
      io.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  const style: CSSProperties | undefined =
    delayMs > 0
      ? {
          transitionDelay: `${delayMs}ms`,
        }
      : undefined;

  return (
    <div
      ref={ref}
      className={cn("reveal relative z-0", visible && "reveal-visible", className)}
      style={style}
    >
      {children}
    </div>
  );
}
