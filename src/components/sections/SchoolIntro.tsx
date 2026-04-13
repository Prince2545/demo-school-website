import Image from "next/image";
import { Section } from "@/components/ui/Section";
import type { SchoolIntroContent } from "@/content/types";

export function SchoolIntro({ content }: { content: SchoolIntroContent }) {
  return (
    <Section
      variant="muted"
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.lead}
    >
      <div className="grid min-w-0 items-center gap-stack-xl lg:grid-cols-2 lg:gap-stack-xl">
        <div className="min-w-0 space-y-stack-md">
          {content.paragraphs.map((p, i) => (
            <p key={i} className="ds-body text-pretty text-gray-700">
              {p}
            </p>
          ))}
        </div>
        <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-card border border-border shadow-card">
          <span className="scroll-image-ambient absolute inset-0 block">
            <Image
              src={content.image}
              alt={content.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              decoding="async"
            />
          </span>
        </div>
      </div>
    </Section>
  );
}
