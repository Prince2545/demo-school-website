import type { LucideIcon } from "lucide-react";

export type SchoolIntroContent = {
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type HighlightCard = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type ValuePillar = {
  title: string;
  description: string;
};

export type AcademicLevel = {
  title: string;
  description: string;
  ages: string;
};

export type AdmissionStep = {
  step: number;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type KeyDate = {
  label: string;
  date: string;
};

export type Facility = {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
};

export type Achievement = {
  title: string;
  description: string;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  coverImage: string;
  coverAlt: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: string;
};
