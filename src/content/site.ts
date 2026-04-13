import type { FooterColumn, NavItem } from "./types";

export const siteConfig = {
  name: "Meridian Academy",
  tagline: "Excellence in learning, character, and community.",
  description:
    "Meridian Academy is a modern independent school demo focused on rigorous academics, wellbeing, and preparing students for a changing world.",
  email: "admissions@meridianacademy.demo",
  phone: "+1 (555) 010-4270",
  address: {
    line1: "1200 Harbor View Drive",
    line2: "Riverside, CA 92501",
    country: "United States",
  },
  hours: "Monday–Friday, 8:00 a.m.–4:30 p.m.",
  social: {
    linkedin: "https://www.linkedin.com",
    youtube: "https://www.youtube.com",
  },
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  { label: "Achievements", href: "/achievements" },
  { label: "Events & News", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Discover",
    links: [
      { label: "About", href: "/about" },
      { label: "Academics", href: "/academics" },
      { label: "Facilities", href: "/facilities" },
    ],
  },
  {
    title: "Families",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Events & News", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Achievements", href: "/achievements" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];
