import type { Testimonial, TimelineItem, ValuePillar } from "./types";

export const aboutHero = {
  eyebrow: "Our school",
  title: "Rooted in purpose. Open to the world.",
  subtitle:
    "Meridian Academy was founded to combine academic ambition with ethical leadership—so graduates can build careers and communities worth inheriting.",
};

export const aboutMission = {
  title: "Mission",
  body: "We cultivate disciplined minds, generous spirits, and courageous citizenship through teaching that respects childhood and prepares adolescents for complexity.",
};

export const aboutVision = {
  title: "Vision",
  body: "To be a model learning community where students design solutions, tell true stories, and practice stewardship of people and planet.",
};

export const aboutTimeline: TimelineItem[] = [
  {
    year: "1998",
    title: "Founding cohort",
    description:
      "Meridian opens with 120 students and a commitment to small classes and outdoor education.",
  },
  {
    year: "2006",
    title: "Arts wing",
    description:
      "A dedicated theater, recording studio, and gallery anchor creative work across divisions.",
  },
  {
    year: "2015",
    title: "Innovation commons",
    description:
      "Makerspaces and design labs become the hub for interdisciplinary capstone projects.",
  },
  {
    year: "2023",
    title: "Sustainability roadmap",
    description:
      "Campus operations align with student-led climate goals and community partnerships.",
  },
];

export const aboutValues: ValuePillar[] = [
  {
    title: "Integrity",
    description:
      "We tell the truth, cite our sources, and own mistakes—expecting the same from one another.",
  },
  {
    title: "Inclusion",
    description:
      "Belonging is practice: accessible spaces, restorative dialogue, and differentiated support.",
  },
  {
    title: "Intellectual courage",
    description:
      "We ask hard questions, revise our thinking, and welcome feedback as a gift.",
  },
];

export const aboutTestimonials: Testimonial[] = [
  {
    quote:
      "We chose Meridian for the writing program. What surprised us was how much our son grew as a teammate—not just a student.",
    name: "David Chen",
    role: "Parent, Grades 4 & 8",
  },
  {
    quote:
      "Faculty remember my name in the hallway and in the lab. That consistency makes hard classes feel possible.",
    name: "Aisha Okonkwo",
    role: "Student, Grade 10",
  },
];

export const leadershipMessage = {
  title: "A note from the Head of School",
  quote:
    "We are not preparing students for a single exam week—we are preparing them for decades of learning. That requires patience, precision, and joy in the work.",
  name: "Dr. Amara Singh",
  role: "Head of School",
};
