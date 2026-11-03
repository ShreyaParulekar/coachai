const DEFAULT_SITE_URL = "http://localhost:3000";

/** Trims whitespace and trailing slashes so paths can be appended safely. */
export function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim().replace(/\/+$/, "");
  return value ? value : DEFAULT_SITE_URL;
}

export const siteConfig = {
  name: "Coach AI",
  tagline: "AI Career Guidance for Students",
  description:
    "Coach AI helps students explore career paths, identify skill gaps, understand industries and plan for Indian entrance exams using verified information and AI-assisted guidance.",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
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

/** Joins a site-relative path onto the configured site URL. */
export function absoluteUrl(path: string, base: string = siteConfig.url): string {
  const root = normalizeSiteUrl(base);
  if (path === "/" || path === "") return root;
  return `${root}/${path.replace(/^\/+/, "")}`;
}

export const heroVideo = {
  src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4",
  poster: "/media/robot-hero-poster.webp",
  width: 1844,
  height: 1124,
} as const;
