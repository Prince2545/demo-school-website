import type { Achievement, Stat, Testimonial } from "./types";

export const achievementsHero = {
  eyebrow: "Outcomes",
  title: "Outcomes that reflect steady effort.",
  subtitle:
    "We celebrate growth as much as trophies—while still pursuing excellence in competitions and external benchmarks.",
};

export const achievementStats: Stat[] = [
  { value: "120+", label: "Regional awards (5 yrs)" },
  { value: "34", label: "National merit finalists (demo)" },
  { value: "28", label: "Sports championships" },
  { value: "12", label: "Service partner orgs." },
];

export const achievementsList: Achievement[] = [
  {
    title: "Debate & public speaking",
    description:
      "National circuit participation with student-coached middle school outreach program.",
  },
  {
    title: "Science fair & robotics",
    description:
      "Annual innovation expo; robotics teams advance to regional finals consistently.",
  },
  {
    title: "Arts recognition",
    description:
      "Band, orchestra, and visual arts students earn honors in state and online festivals.",
  },
  {
    title: "Community impact",
    description:
      "Senior service projects address food security, literacy, and environmental restoration.",
  },
];

export const alumniHighlights =
  "Alumni pursue engineering, medicine, education, and public service—with many crediting Meridian’s writing-intensive program for early career readiness.";

export const achievementsTestimonials: Testimonial[] = [
  {
    quote:
      "Winning regionals mattered—but the bigger win was learning how to prep as a team without burning out.",
    name: "Riley Santos",
    role: "Robotics co-captain, Class of 2025",
  },
  {
    quote:
      "Meridian taught me to advocate for ideas with evidence. That habit carried straight into my first research lab in college.",
    name: "Noah Ibrahim",
    role: "Alumnus, Biomedical engineering",
  },
];
