import type { AdmissionStep, FaqItem, KeyDate } from "./types";

export const admissionsHero = {
  eyebrow: "Admissions",
  title: "Thoughtful admissions. Transparent next steps.",
  subtitle:
    "We look for families who value partnership and students who are ready to contribute to a kind, ambitious community.",
};

export const admissionSteps: AdmissionStep[] = [
  {
    step: 1,
    title: "Inquire",
    description:
      "Share your interests and schedule a campus tour or virtual conversation with our team.",
  },
  {
    step: 2,
    title: "Apply",
    description:
      "Submit transcripts, teacher recommendations, and a student writing sample through the portal.",
  },
  {
    step: 3,
    title: "Visit day",
    description:
      "Applicants join a class, meet faculty, and participate in a collaborative activity.",
  },
  {
    step: 4,
    title: "Decision",
    description:
      "Families receive a clear decision timeline and financial aid information where applicable.",
  },
];

export const admissionKeyDates: KeyDate[] = [
  { label: "Open applications", date: "September 1" },
  { label: "Priority deadline", date: "January 15" },
  { label: "Regular notification", date: "March 10" },
  { label: "Reply deadline", date: "April 10" },
];

export const admissionFaqs: FaqItem[] = [
  {
    question: "Do you offer financial aid?",
    answer:
      "Yes. Aid is need-based and reviewed annually. A separate application is required with supporting documentation.",
  },
  {
    question: "Is there an entrance exam?",
    answer:
      "We use a holistic file review. Standardized testing is optional and considered in context with coursework and recommendations.",
  },
  {
    question: "Do you accept mid-year transfers?",
    answer:
      "Occasionally, space permitting in specific grades. Contact admissions for current availability.",
  },
];

export const feesSummary =
  "Tuition ranges are published annually (demo site). A robust indexed tuition model supports access; details are shared after inquiry.";
