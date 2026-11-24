import ilo from "./generated/ilo-india-employment-2025.json";
import so from "./generated/so2025-india.json";
import type { SourceId } from "./sources";

type Item = { name: string; count: number; pct: number };
type SkillBlock = { n_answered: number; items: Item[] };
type RoleProfile = {
  n: number;
  education: { level: string; pct: number }[];
  LanguageHaveWorkedWith: SkillBlock;
  WebframeHaveWorkedWith: SkillBlock;
  DatabaseHaveWorkedWith: SkillBlock;
  PlatformHaveWorkedWith: SkillBlock;
  salary_by_band_inr: { band: string; n: number; median_inr: number | null }[];
};

export const EXPERIENCE_BANDS: Record<string, string> = {
  "0-2": "0–2 years",
  "3-7": "3–7 years",
  "8-14": "8–14 years",
  "15+": "15+ years",
};

const ROLE_LABELS: Record<string, string> = {
  "Developer, full-stack": "Full-stack developer",
  "Developer, back-end": "Back-end developer",
  "Developer, front-end": "Front-end developer",
  "Developer, mobile": "Mobile developer",
  "Architect, software or solutions": "Software / solutions architect",
  "Developer, desktop or enterprise applications": "Desktop / enterprise developer",
  "Data engineer": "Data engineer",
  "AI/ML engineer": "AI/ML engineer",
  "Engineering manager": "Engineering manager",
};

export function roleLabel(raw: string): string {
  return ROLE_LABELS[raw] ?? raw;
}

const SHORT_ROLE: Record<string, string> = {
  "Software / solutions architect": "Architect",
  "Desktop / enterprise developer": "Desktop/enterprise",
};

/** Compact role name for chart axes, e.g. "Full-stack". */
export function shortRole(raw: string): string {
  const label = roleLabel(raw);
  return SHORT_ROLE[label] ?? label.replace(/ developer$/, "");
}

export function roleSlug(raw: string): string {
  return roleLabel(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const surveyMeta = {
  indiaRespondents: so.n_india_pro_employed,
  globalRespondents: so.n_global_pro_employed_excl_india,
  sources: ["so-2025"] as SourceId[],
};

/** Median annual pay (USD) for the same role and experience band, India vs rest of world. */
export const salaryComparison = so.dumbbell.map((r) => ({
  label: `${roleLabel(r.role)} · ${EXPERIENCE_BANDS[r.band]}`,
  short: `${shortRole(r.role)} · ${r.band} yrs`,
  role: roleLabel(r.role),
  band: r.band,
  india: r.india_median_usd,
  global: r.global_median_usd,
  nIndia: r.n_india,
  nGlobal: r.n_global,
}));

/** INR annual pay distribution by experience for Indian professional developers. */
export const salaryDistribution = so.box_inr.map((b) => ({
  band: EXPERIENCE_BANDS[b.band],
  n: b.n,
  low: b.p5,
  q1: b.q1,
  median: b.median,
  q3: b.q3,
  high: b.p95,
}));

const skills = so.skills as Record<string, SkillBlock>;

export const SKILL_GROUPS = [
  { key: "LanguageHaveWorkedWith", label: "Languages" },
  { key: "WebframeHaveWorkedWith", label: "Web frameworks" },
  { key: "DatabaseHaveWorkedWith", label: "Databases" },
  { key: "PlatformHaveWorkedWith", label: "Platforms and dev tools" },
] as const;

/** Share of Indian professional developers who used each technology in the past year. */
export function skillDemand(topPerGroup = 6) {
  return SKILL_GROUPS.map((g) => ({
    group: g.label,
    answered: skills[g.key].n_answered,
    items: skills[g.key].items.slice(0, topPerGroup),
  }));
}

/** Pareto of language mentions: counts and cumulative share of all top-N mentions. */
export function languagePareto(top = 10) {
  const items = skills.LanguageHaveWorkedWith.items.slice(0, top);
  return { answered: skills.LanguageHaveWorkedWith.n_answered, items };
}

export const roleSkillLinks = so.role_skill_links.map((l) => ({
  from: shortRole(l.role),
  role: roleLabel(l.role),
  to: l.skill,
  weight: l.count,
  pctOfRole: l.pct_of_role,
  nRole: l.n_role,
}));

const profiles = so.role_profiles as Record<string, RoleProfile>;

export type RoleInsight = {
  slug: string;
  title: string;
  respondents: number;
  education: { level: string; pct: number }[];
  languages: Item[];
  frameworks: Item[];
  databases: Item[];
  platforms: Item[];
  salaryByExperience: { band: string; n: number; medianInr: number | null }[];
};

export const roleInsights: RoleInsight[] = Object.entries(profiles)
  .filter(([raw]) => !raw.startsWith("Other"))
  .map(([raw, p]) => ({
    slug: roleSlug(raw),
    title: roleLabel(raw),
    respondents: p.n,
    education: p.education,
    languages: p.LanguageHaveWorkedWith.items,
    frameworks: p.WebframeHaveWorkedWith.items,
    databases: p.DatabaseHaveWorkedWith.items,
    platforms: p.PlatformHaveWorkedWith.items,
    salaryByExperience: p.salary_by_band_inr.map((s) => ({
      band: EXPERIENCE_BANDS[s.band],
      n: s.n,
      medianInr: s.median_inr,
    })),
  }));

export type EmploymentSection = { code: string; name: string; sector: string; employed_thousands: number };

export const employment = {
  year: ilo.year,
  total: ilo.total as number,
  sections: ilo.sections as EmploymentSection[],
  sources: ["ilostat-plfs"] as SourceId[],
};

export function sectorTotals() {
  const totals = new Map<string, number>();
  for (const s of employment.sections) totals.set(s.sector, (totals.get(s.sector) ?? 0) + s.employed_thousands);
  return [...totals.entries()].map(([sector, value]) => ({ sector, value, share: value / employment.total }));
}

/** Industries shown as filters. Only Information and communication has role-level survey data. */
export const industries = employment.sections
  .slice()
  .sort((a, b) => b.employed_thousands - a.employed_thousands)
  .map((s) => ({
    ...s,
    slug: s.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    share: s.employed_thousands / employment.total,
    hasRoleData: s.code === "J",
  }));

export function formatInr(value: number): string {
  if (value >= 1e7) return `₹${(value / 1e7).toFixed(1)} Cr`;
  if (value >= 1e5) return `₹${(value / 1e5).toFixed(1)} L`;
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export function formatUsd(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

/**
 * Technologies Indian developers want to work with next year compared with current use.
 * Positive gap = more respondents want to use it than use it today.
 */
export function desiredVsUsed(top = 8) {
  const used = new Map(skills.LanguageHaveWorkedWith.items.map((i) => [i.name, i.pct]));
  return skills.LanguageWantToWorkWith.items.slice(0, top).flatMap((i) => {
    const use = used.get(i.name);
    // Skip languages outside the published "used" list rather than treating them as 0%.
    if (use === undefined) return [];
    return [{ name: i.name, want: i.pct, use, gap: Math.round((i.pct - use) * 10) / 10 }];
  });
}

/** Services share of total employment in India (World Bank, modelled ILO estimate). */
export const servicesShare = {
  points: [
    { year: 2024, pct: 32.27 },
    { year: 2025, pct: 32.56 },
  ],
  sources: ["worldbank-services"] as SourceId[],
};
