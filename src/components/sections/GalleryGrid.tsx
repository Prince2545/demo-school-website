import Image from "next/image";
import type { GalleryImage } from "@/content/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <ul className="columns-1 gap-stack-md sm:columns-2 sm:gap-stack-lg lg:columns-3">
      {images.map((img) => (
        <li key={img.id} className="mb-stack-md break-inside-avoid sm:mb-stack-lg">
          <figure className="overflow-hidden rounded-lg border border-border bg-surface-elevated shadow-card">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="px-stack-md py-stack-sm text-xs font-medium uppercase tracking-wide text-teal-700">
              {img.category}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
