import type { NewsItem } from "./types";

export const eventsHero = {
  eyebrow: "Campus life",
  title: "Events & news",
  subtitle:
    "Stay current with campus highlights, admissions deadlines, and student-led initiatives.",
};

export const eventsPageIntro =
  "Stories are curated by our communications team with input from division heads—so you see a fair snapshot of arts, STEM, service, and student voice.";

export const newsItems: NewsItem[] = [
  {
    slug: "winter-concert-2026",
    title: "Winter concert celebrates student composers",
    date: "2026-01-12",
    excerpt:
      "Upper school ensembles premiered original works alongside chamber classics in a sold-out evening.",
    category: "Arts",
    coverImage:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&q=80",
    coverAlt: "Orchestra performing on stage",
  },
  {
    slug: "robotics-regional",
    title: "Robotics team advances after design interview",
    date: "2025-12-03",
    excerpt:
      "Judges praised the team’s documentation habits and resilient autonomous routines under pressure.",
    category: "STEM",
    coverImage:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
    coverAlt: "Students working on a robotics project",
  },
  {
    slug: "service-day",
    title: "All-school service day partners with local farms",
    date: "2025-11-18",
    excerpt:
      "Students packaged produce, restored trails, and raised funds for a regional food bank.",
    category: "Community",
    coverImage:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
    coverAlt: "Diverse group of students laughing together outdoors on campus",
  },
];
