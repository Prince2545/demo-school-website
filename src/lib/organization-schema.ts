import { siteConfig } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

export function getOrganizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    description: siteConfig.description,
    url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: "Riverside",
      addressRegion: "CA",
      postalCode: "92501",
      addressCountry: siteConfig.address.country,
    },
    sameAs: [siteConfig.social.linkedin, siteConfig.social.youtube],
  };
}
