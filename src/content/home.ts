import {
  BookOpen,
  FlaskConical,
  HeartHandshake,
  Users,
} from "lucide-react";
import type {
  Feature,
  SchoolIntroContent,
  Stat,
  Testimonial,
} from "./types";

export const homeHero = {
  eyebrow: "Independent K–12",
  title: "An education that respects attention—and builds depth.",
  subtitle:
    "Meridian pairs rigorous coursework with advisory care, studio arts, and real-world projects so graduates leave confident, grounded, and ready to lead.",
  primaryCta: { label: "Plan a visit", href: "/contact" },
  secondaryCta: { label: "Admissions", href: "/admissions" },
  image:
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&q=80",
  imageAlt: "Rows of desks in a bright, modern classroom ready for learning",
};

export const homeStats: Stat[] = [
  { value: "18", label: "Avg. class size" },
  { value: "42", label: "Clubs & teams" },
  { value: "96%", label: "Four-year college placement" },
  { value: "1:8", label: "Student–faculty ratio" },
];

export const homeIntro: SchoolIntroContent = {
  eyebrow: "Our school",
  title: "A community built on trust—and high standards.",
  lead: "Families choose Meridian when they want a campus culture that is warm, orderly, and intellectually serious.",
  paragraphs: [
    "From kindergarten through graduation, students learn to write clearly, argue carefully, and collaborate generously. Faculty stay with subjects long enough to coach growth, not just grades.",
    "We are intentionally smaller: enough breadth for dozens of pathways, small enough that every child is visible.",
  ],
  image:
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&q=80",
  imageAlt: "Students together in a welcoming school hallway",
};

export const homeAcademicsPreview = {
  eyebrow: "Academics",
  title: "Programs that connect ideas across disciplines.",
  description:
    "Core skills repeat with increasing complexity—so students recognize patterns, transfer knowledge, and build durable expertise.",
};

export const homeAcademicsFeatures: Feature[] = [
  {
    title: "Literacy & reasoning",
    description:
      "Daily writing, seminar discussion, and problem sets that reward clarity, evidence, and revision.",
    icon: BookOpen,
  },
  {
    title: "STEM & design",
    description:
      "Labs, robotics, and fabrication studios where hypotheses are tested with sensors, code, and prototypes.",
    icon: FlaskConical,
  },
  {
    title: "Wellbeing & advisory",
    description:
      "Weekly advisory, counseling partnerships, and habits coaching woven into the schedule—not added as homework.",
    icon: HeartHandshake,
  },
  {
    title: "Global citizenship",
    description:
      "World languages, model UN, service learning, and exchange opportunities that widen perspective early.",
    icon: Users,
  },
];

export const homeAdmissionsPreview = {
  eyebrow: "Admissions",
  title: "Four clear steps from first hello to enrollment.",
  description:
    "Transparent timelines, generous campus visits, and a holistic review that sees the whole student.",
  primaryCta: { label: "Start your application", href: "/admissions" },
  secondaryCta: { label: "Request information", href: "/contact" },
};

export const homeFacilitiesPreview = {
  eyebrow: "Campus",
  title: "Spaces designed for focus, collaboration, and joy.",
  description:
    "Libraries, labs, studios, and athletics venues are renewed on a steady cycle so facilities match the program.",
};

export const homeAchievementsTestimonials = {
  eyebrow: "Outcomes & voices",
  title: "Recognition matters—but character comes first.",
  description:
    "Recent highlights from competitions and community work, alongside families who live the Meridian experience daily.",
};

export const homeNewsPreview = {
  eyebrow: "Events & news",
  title: "What is happening on campus this season.",
  description:
    "Concerts, robotics meets, service days, and leadership notes from across the divisions.",
};

export const homeGalleryPreview = {
  eyebrow: "Gallery",
  title: "A glimpse of life between bells.",
  description:
    "Classrooms, fields, rehearsals, and quiet corners where students read, sketch, and recharge.",
};

export const homeContactCta = {
  title: "Visit Meridian on a tour morning.",
  description:
    "Walk classes, meet student ambassadors, and ask candid questions of our admissions and leadership teams.",
  primaryHref: "/contact" as const,
  primaryLabel: "Schedule a visit",
  secondaryHref: "/admissions" as const,
  secondaryLabel: "View admissions",
};

export const homeTestimonials: Testimonial[] = [
  {
    quote:
      "Teachers know our child’s strengths and blind spots. Conferences feel collaborative, not defensive.",
    name: "Priya Nandakumar",
    role: "Parent, Grades 6 & 10",
  },
  {
    quote:
      "I used to fear writing. Now I revise essays the way my coach taught me—structure first, voice second.",
    name: "Mateo Alvarez",
    role: "Student, Grade 11",
  },
];
