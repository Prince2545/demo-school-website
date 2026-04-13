import { BookOpen, ClipboardCheck, Microscope } from "lucide-react";
import type { AcademicLevel, Feature } from "./types";

export const academicsHero = {
  eyebrow: "Academics",
  title: "Academics built for depth and transfer.",
  subtitle:
    "Programs emphasize conceptual understanding, communication, and habits of mind that travel across disciplines.",
};

export const academicPillarFeatures: Feature[] = [
  {
    title: "Literacy & numeracy",
    description:
      "Foundational fluency with daily reading, writing, and problem-solving routines that build stamina.",
    icon: BookOpen,
  },
  {
    title: "Inquiry projects",
    description:
      "Guided research cycles teach sourcing, synthesis, and presentation to authentic audiences.",
    icon: Microscope,
  },
  {
    title: "Assessment for growth",
    description:
      "Rubrics, portfolios, and conferences make expectations visible and progress actionable.",
    icon: ClipboardCheck,
  },
];

export const academicLevels: AcademicLevel[] = [
  {
    title: "Primary (K–5)",
    ages: "Ages 5–11",
    description:
      "Structured play, phonics and numeracy, world languages exposure, and social-emotional coaching in small cohorts.",
  },
  {
    title: "Middle (6–8)",
    ages: "Ages 11–14",
    description:
      "Departmental depth begins with advisory anchors, lab sciences, and guided independence in homework.",
  },
  {
    title: "Upper (9–12)",
    ages: "Ages 14–18",
    description:
      "Honors pathways, capstone research, internships, and college counseling integrated across junior and senior years.",
  },
];

export const facultyStandards =
  "Faculty engage in annual curriculum reviews, peer observation cycles, and professional learning aligned to student outcomes—not compliance busywork.";

export const academicsSpotlight =
  "Every department publishes essential questions and vertical skills so families can see how learning connects from year to year.";
