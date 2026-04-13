import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig, footerColumns } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-inverse bg-surface-inverse text-gray-200">
      <Container className="py-section-y md:py-section-y-lg">
        <div className="grid gap-stack-xl md:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <p className="font-serif text-xl font-semibold tracking-tight text-white">
              {siteConfig.name}
            </p>
            <p className="ds-body mt-stack-md text-gray-200">{siteConfig.tagline}</p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title} className="min-w-0">
              <p className="ds-eyebrow ds-eyebrow--on-dark">{col.title}</p>
              <ul className="mt-stack-md space-y-1">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="ds-body inline-flex min-h-11 items-center rounded-button py-1 text-gray-200 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-stack-xl flex flex-col gap-stack-md border-t border-border-inverse pt-stack-lg text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-gray-400">
            © {new Date().getFullYear()} {siteConfig.name}. Demo website.
          </p>
          <div className="flex flex-wrap gap-x-stack-lg gap-y-2">
            <a
              href={siteConfig.social.linkedin}
              className="inline-flex min-h-11 items-center font-medium text-gray-200 transition-colors hover:text-white"
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`${siteConfig.name} on LinkedIn (opens in a new tab)`}
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.social.youtube}
              className="inline-flex min-h-11 items-center font-medium text-gray-200 transition-colors hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} on YouTube (opens in a new tab)`}
            >
              YouTube
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
