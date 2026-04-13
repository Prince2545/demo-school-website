import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import type { GalleryImage } from "@/content/types";

export function GalleryPreview({
  eyebrow,
  title,
  description,
  images,
}: {
  eyebrow: string;
  title: string;
  description: string;
  images: GalleryImage[];
}) {
  return (
    <Section variant="muted" eyebrow={eyebrow} title={title} description={description}>
      <ul className="grid min-w-0 grid-cols-2 gap-stack-md sm:grid-cols-4 sm:gap-stack-lg">
        {images.map((img) => (
          <li key={img.id} className="min-w-0">
            <Link
              href="/gallery"
              className="ds-surface-lift group block overflow-hidden rounded-lg border border-border bg-surface-elevated shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50"
            >
              <div className="relative aspect-square w-full min-h-0">
                <span className="scroll-image-ambient absolute inset-0 block">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </div>
              <p className="border-t border-border px-2 py-2 text-center text-xs font-semibold uppercase tracking-wide text-teal-700">
                {img.category}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-stack-xl flex justify-center sm:justify-start">
        <Button href="/gallery" variant="secondary" size="lg">
          View full gallery
        </Button>
      </div>
    </Section>
  );
}
