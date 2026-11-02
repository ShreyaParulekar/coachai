export const siteConfig = {
  name: "Coach AI",
  tagline: "AI Career Guidance for Students",
  description:
    "Coach AI helps students explore career paths, identify skill gaps, understand industries and plan for Indian entrance exams using verified information and AI-assisted guidance.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: "Shreya Parulekar",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Entrance Roadmap", href: "/entrance-roadmap" },
  { label: "SkillLens", href: "/skilllens" },
  { label: "Industry Insights", href: "/industry-insights" },
  { label: "About", href: "/about" },
];

export const primaryCta: NavItem = { label: "Start SkillLens", href: "/skilllens" };

export const footerTools: NavItem[] = [
  { label: "Entrance Roadmap", href: "/entrance-roadmap" },
  { label: "SkillLens", href: "/skilllens" },
  { label: "Industry Insights", href: "/industry-insights" },
];

export const footerCompany: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];
