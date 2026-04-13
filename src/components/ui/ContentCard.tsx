import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Card } from "./Card";

export function ContentCard({
  title,
  excerpt,
  href,
  meta,
  image,
  imageAlt,
  imageScrollAmbient = false,
  linkLabel = "Read more",
  className,
}: {
  title: string;
  excerpt?: string;
  href: string;
  meta?: string;
  image?: string;
  imageAlt?: string;
  /** Scroll-driven scale on image (CSS view timeline; use on key marketing rows). */
  imageScrollAmbient?: boolean;
  /** Screen-reader hint for the card destination (visible text stays `linkLabel`). */
  linkLabel?: string;
  className?: string;
}) {
  const showImage = Boolean(image && imageAlt);
  const imgSrc = image ?? "";
  const imgAlt = imageAlt ?? "";

  return (
    <Card
      variant="elevated"
      className={cn("group flex h-full flex-col overflow-hidden", className)}
    >
      <Link
        href={href}
        className="flex h-full min-h-0 flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
      >
        {showImage && (
          <div className="relative aspect-[16/10] w-full min-h-0 shrink-0 overflow-hidden">
            {imageScrollAmbient ? (
              <span className="scroll-image-ambient absolute inset-0 block">
                <Image
                  src={imgSrc}
                  alt={imgAlt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            ) : (
              <Image
                src={imgSrc}
                alt={imgAlt}
                fill
                className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
        )}
        <div className="flex min-h-0 flex-1 flex-col p-6 sm:p-7">
          {meta && (
            <p className="mb-stack-sm text-xs font-semibold uppercase tracking-wide text-teal-700">
              {meta}
            </p>
          )}
          <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight text-navy-950 transition-colors group-hover:text-royal-700">
            {title}
          </h3>
          {excerpt && (
            <p className="ds-body mt-stack-md flex-1 text-gray-700">{excerpt}</p>
          )}
          <span className="ds-button-text mt-stack-lg inline-flex min-h-11 items-center rounded-button text-sm text-royal-700 underline-offset-4 group-hover:underline">
            {linkLabel}
          </span>
        </div>
      </Link>
    </Card>
  );
}
