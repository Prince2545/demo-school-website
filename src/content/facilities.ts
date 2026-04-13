import { Dumbbell, Leaf, ShieldCheck } from "lucide-react";
import type { Facility, Feature } from "./types";

export const facilitiesHero = {
  eyebrow: "Campus",
  title: "Spaces that invite focus—and collaboration.",
  subtitle:
    "Our campus pairs quiet study zones with high-energy studios so students can match the environment to the task.",
};

export const facilityProgramFeatures: Feature[] = [
  {
    title: "Safety & access",
    description:
      "Clear visitor protocols, secure entries, and inclusive routes so every student can move independently with confidence.",
    icon: ShieldCheck,
  },
  {
    title: "Wellness built-in",
    description:
      "Natural light, acoustically treated classrooms, and dedicated recovery spaces support long days of learning.",
    icon: Dumbbell,
  },
  {
    title: "Sustainable operations",
    description:
      "Efficient HVAC, native landscaping, and student-led audits keep our footprint visible—and improvable.",
    icon: Leaf,
  },
];

export const facilities: Facility[] = [
  {
    id: "library",
    title: "Research library",
    description:
      "Two floors of stacks, seminar rooms, and a digital scholarship desk with archivist support.",
    category: "Academic",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&q=80",
    imageAlt: "Library interior with wooden shelves and reading tables",
  },
  {
    id: "labs",
    title: "STEM laboratories",
    description:
      "Physics, chemistry, and biology suites with ventilated prep areas and sensor-based experiments.",
    category: "Academic",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    imageAlt: "Chemistry laboratory bench with glassware and equipment",
  },
  {
    id: "arts",
    title: "Arts complex",
    description:
      "Theater black box, rehearsal rooms, kiln studio, and digital media lab for film and sound.",
    category: "Arts",
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&q=80",
    imageAlt: "Concert hall stage with warm lighting",
  },
  {
    id: "athletics",
    title: "Athletics & wellness",
    description:
      "Field house, pool, strength studio, and trainers who prioritize injury prevention and recovery.",
    category: "Athletics",
    image:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&q=80",
    imageAlt: "Indoor swimming pool lanes",
  },
];
