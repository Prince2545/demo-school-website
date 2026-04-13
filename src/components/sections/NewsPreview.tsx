import { Section } from "@/components/ui/Section";
import { ContentCard } from "@/components/ui/ContentCard";
import type { NewsItem } from "@/content/types";

function formatNewsMeta(item: NewsItem) {
  return `${item.category} · ${new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(item.date))}`;
}

export function NewsPreview({
  eyebrow,
  title,
  description,
  items,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: NewsItem[];
}) {
  return (
    <Section variant="default" eyebrow={eyebrow} title={title} description={description}>
      <ul className="grid min-w-0 gap-stack-xl md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.slug} className="min-w-0">
            <ContentCard
              title={item.title}
              excerpt={item.excerpt}
              href={`/events/${item.slug}`}
              meta={formatNewsMeta(item)}
              image={item.coverImage}
              imageAlt={item.coverAlt}
              imageScrollAmbient
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
