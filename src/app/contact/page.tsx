import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/content/site";
import { toTelHref } from "@/lib/tel-href";
import { contactHero } from "@/content/contactPage";
import { submitContact } from "./actions";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit hours, address, and contact form for Meridian Academy admissions and general inquiries.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  return (
    <>
      <Hero
        variant="centered"
        eyebrow={contactHero.eyebrow}
        title={contactHero.title}
        subtitle={contactHero.subtitle}
      />
      <Section variant="muted" title="Visit & phone">
        <div className="grid min-w-0 gap-stack-xl lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl font-semibold text-navy-950">
              Campus address
            </h3>
            <address className="mt-3 not-italic text-sm leading-relaxed text-gray-700">
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
              <br />
              {siteConfig.address.country}
            </address>
            <h3 className="mt-8 font-serif text-xl font-semibold text-navy-950">
              Office hours
            </h3>
            <p className="mt-3 text-sm text-gray-700">{siteConfig.hours}</p>
            <h3 className="mt-8 font-serif text-xl font-semibold text-navy-950">
              Direct lines
            </h3>
            <p className="mt-3 text-sm text-gray-700">
              Phone:{" "}
              <a
                className="font-semibold text-royal-700"
                href={toTelHref(siteConfig.phone)}
              >
                {siteConfig.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-gray-700">
              Email:{" "}
              <a className="font-semibold text-royal-700" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </p>
          </div>
          <div className="min-w-0">
            <ContactForm action={submitContact} status={status} />
          </div>
        </div>
      </Section>
    </>
  );
}
