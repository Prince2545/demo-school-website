"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { mainNav, siteConfig } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const prevOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const closeIfDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeIfDesktop);
    return () => mq.removeEventListener("change", closeIfDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => {
      menuPanelRef.current?.querySelector<HTMLElement>("a")?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (prevOpen.current && !open) {
      menuButtonRef.current?.focus();
    }
    prevOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = menuPanelRef.current;
    if (!panel) return;

    const getFocusables = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = getFocusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    panel.addEventListener("keydown", onKeyDown);
    return () => panel.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[9999] border-b border-border-strong transition-[box-shadow,background-color] duration-300 ease-out pointer-events-auto",
        "lg:backdrop-blur",
        scrolled
          ? "bg-surface-elevated shadow-md"
          : "bg-surface-elevated/95 shadow-header supports-[backdrop-filter]:bg-surface-elevated/90 max-lg:bg-surface-elevated",
      )}
    >
      <Container className="relative flex min-h-16 items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          className="min-w-0 shrink font-serif text-lg font-semibold tracking-tight text-navy-950 transition-colors hover:text-royal-700 sm:text-xl lg:shrink-0"
        >
          <span className="block max-lg:truncate lg:whitespace-nowrap">
            {siteConfig.name}
          </span>
        </Link>
        <nav
          className="hidden min-w-0 items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "ds-label-nav inline-flex min-h-11 items-center rounded-button px-3 transition-colors",
                  active
                    ? "bg-navy-950/5 text-royal-700"
                    : "text-navy-950 hover:bg-navy-950/5",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/admissions" size="sm" className="ml-1 shrink-0">
            Apply
          </Button>
        </nav>
        <div className="relative flex shrink-0 items-center gap-2 lg:hidden">
          <Button href="/contact" size="sm" className="shrink-0">
            Visit
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className="relative inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-button border border-border bg-surface-elevated text-navy-950 shadow-xs transition-colors hover:bg-gray-100 pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
        <div className="hidden shrink-0 lg:block">
          <Button href="/contact" variant="secondary" size="sm">
            Plan a visit
          </Button>
        </div>
      </Container>
      {open && (
        <>
          <div
            className="fixed inset-x-0 top-16 bottom-0 z-[9980] bg-navy-950/40 lg:hidden"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <div
            ref={menuPanelRef}
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 z-[9988] flex flex-col overflow-y-auto overscroll-contain border-t border-border bg-surface-elevated shadow-lg lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <Container className="flex flex-col gap-1 py-4 pb-6">
              {mainNav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="ds-label-nav flex min-h-12 touch-manipulation items-center rounded-button px-3 py-2 text-navy-950 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4 flex flex-col gap-stack-md border-t border-border pt-4">
                <Button
                  href="/admissions"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Apply
                </Button>
                <Button
                  href="/contact"
                  variant="secondary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Plan a visit
                </Button>
              </div>
            </Container>
          </div>
        </>
      )}
    </header>
  );
}
