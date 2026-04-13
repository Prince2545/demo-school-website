import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { newsItems } from "@/content/events";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return { title: "Story" };
  return {
    title: item.title,
    description: item.excerpt,
    openGraph: {
      title: item.title,
      description: item.excerpt,
      images: [{ url: item.coverImage, alt: item.coverAlt }],
    },
  };
}

export default async function EventArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <article className="min-w-0">
      <header className="border-b border-border-strong bg-surface-elevated">
        <Container className="max-w-3xl py-stack-xl md:py-section-y-lg">
          <p className="ds-eyebrow ds-eyebrow--default">{item.category}</p>
          <h1 className="scroll-heading-ambient-hero mt-stack-md origin-left font-serif text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            {item.title}
          </h1>
          <time
            className="mt-stack-md block text-sm text-gray-700"
            dateTime={item.date}
          >
            {new Intl.DateTimeFormat("en-US", {
              dateStyle: "long",
            }).format(new Date(item.date))}
          </time>
        </Container>
      </header>
      <Container className="pt-stack-lg md:pt-stack-xl">
        <div className="relative aspect-[21/9] w-full min-h-0 overflow-hidden rounded-card border border-border bg-gray-100 shadow-card">
          <span className="scroll-image-ambient absolute inset-0 block">
            <Image
              src={item.coverImage}
              alt={item.coverAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1152px"
              decoding="async"
            />
          </span>
        </div>
      </Container>
      <Section variant="muted" className="!pt-stack-xl md:!pt-stack-xl" reveal={false}>
        <div className="prose-width mx-auto">
          <p className="ds-body-lg text-pretty text-gray-700">{item.excerpt}</p>
          <p className="mt-stack-lg text-sm leading-relaxed text-gray-700">
            This demo page shows how a full story would read once connected to a
            CMS or MDX. In a live site, you would publish student quotes, photo
            credits, related programs, and downloadable programs—keeping families
            informed without leaving the article.
          </p>
          <div className="mt-stack-xl">
            <Button href="/events" variant="secondary">
              ← All events & news
            </Button>
          </div>
        </div>
      </Section>
    </article>
  );
}
