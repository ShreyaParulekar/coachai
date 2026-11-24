import { getRoleContext } from "@/data/skilllens/taxonomy";
import { INDUSTRY_ISIC, ROLE_MAPPINGS } from "./mappings";
import { METRIC_RECORDS } from "./metrics";
import { ISCO08_MAJOR, iscoMajorGroupForRole, occupationEmploymentRecords } from "./occupations";
import type { Availability, CareerMarket, MetricKind, MetricRecord, ResolvedMetric } from "./types";

const DEV_INDUSTRIES = new Set(["it-software", "ai-data", "cybersecurity"]);

function isDevRole(roleId: string): boolean {
  const ctx = getRoleContext(roleId);
  return !!ctx && DEV_INDUSTRIES.has(ctx.industry.id);
}

function resolved(
  kind: MetricKind,
  state: ResolvedMetric["state"],
  records: MetricRecord[],
  note?: string,
): ResolvedMetric {
  return { kind, state, records, note };
}

const NONE_NOTES: Record<MetricKind, string> = {
  salary_median: "Verified salary information is not available for this career — no role-specific, industry-level or proxy salary dataset exists in the current sources.",
  salary_distribution: "No salary distribution data exists for this career or a related cohort.",
  employment: "No employment classification data is mapped for this career's industry.",
  skill_share: "No skill or technology usage data is available for this career or a related cohort.",
  education_share: "No education-level survey data is available for this career.",
  respondent_count: "No respondent-count data is available for this career.",
  indicator: "No national indicator data is mapped for this career's context.",
  hiring_postings: "No job-posting data is available for this career.",
};

function noneNote(kind: MetricKind): string {
  return NONE_NOTES[kind];
}

/**
 * Central metric resolver. Every metric kind returns an explicit state —
 * role / industry / proxy / none — and never substitutes another career's
 * statistics. Callers must render `state` honestly.
 */
export function resolveCareerMarket(roleId: string, records?: MetricRecord[]): CareerMarket {
  const ctx = getRoleContext(roleId);
  // When a record set is supplied (e.g. Supabase-backed), resolve against it;
  // otherwise use the bundled normalized records. Same logic either way.
  const all = records ?? METRIC_RECORDS;
  const forRole = (kind?: MetricRecord["kind"]) =>
    all.filter((r) => r.roleId === roleId && (!kind || r.kind === kind));
  const cohort = (kind: MetricRecord["kind"]) => all.filter((r) => !r.roleId && r.kind === kind);
  // Career roles are India-market roles: scope industry/occupation lookups to
  // geo IN and prefer the latest reporting period (multi-year series since
  // 2026-11-23). Other geos exist for Market Trends country comparisons only.
  const forIsic = (isic?: string) =>
    isic
      ? all
          .filter((r) => r.isic4 === isic && r.kind === "employment" && r.geo === "IN")
          .sort((a, b) => Number(b.period) - Number(a.period))
      : [];

  /* ---- salary ---- */
  const roleSalary = forRole("salary_median");
  let salary: ResolvedMetric;
  if (roleSalary.length) {
    salary = resolved("salary_median", "role", roleSalary);
  } else if (isDevRole(roleId)) {
    const proxy = cohort("salary_distribution");
    salary = resolved(
      "salary_median",
      proxy.length ? "proxy" : "none",
      proxy,
      proxy.length
        ? "No role-specific salary data. Showing the all-developers INR-paid cohort as a related proxy — a currency-conditioned subset, not this role's pay."
        : noneNote("salary_median"),
    );
  } else {
    salary = resolved("salary_median", "none", [], noneNote("salary_median"));
  }

  /* ---- employment ---- */
  const isic = ctx ? INDUSTRY_ISIC[ctx.industry.id] : undefined;
  const emp = forIsic(isic);
  const employment: ResolvedMetric = emp.length
    ? resolved(
        "employment",
        "industry",
        emp,
        `Employment is reported at ISIC section ${isic} level — an industry classification, not an occupational headcount for this role.`,
      )
    : resolved("employment", "none", [], noneNote("employment"));

  /* ---- skills ---- */
  const roleSkills = forRole("skill_share");
  let skills: ResolvedMetric;
  if (roleSkills.length) {
    skills = resolved("skill_share", "role", roleSkills);
  } else if (isDevRole(roleId)) {
    const proxy = cohort("skill_share");
    skills = resolved(
      "skill_share",
      proxy.length ? "proxy" : "none",
      proxy,
      proxy.length
        ? "No role-specific skill data. Showing technology usage across all surveyed developers — usage, not employer demand."
        : noneNote("skill_share"),
    );
  } else {
    skills = resolved("skill_share", "none", [], noneNote("skill_share"));
  }

  /* ---- education ---- */
  const edu = forRole("education_share");
  const education: ResolvedMetric = edu.length
    ? resolved("education_share", "role", edu)
    : resolved("education_share", "none", [], noneNote("education_share"));

  /* ---- experience ---- */
  const roleBands = forRole("salary_median").filter((r) => r.currency === "INR");
  let experience: ResolvedMetric;
  if (roleBands.length) {
    experience = resolved("salary_median", "role", roleBands);
  } else if (isDevRole(roleId)) {
    const proxy = cohort("salary_distribution");
    experience = resolved(
      "salary_median",
      proxy.length ? "proxy" : "none",
      proxy,
      proxy.length
        ? "Experience bands shown for the all-developers INR-paid cohort, not this role."
        : noneNote("salary_median"),
    );
  } else {
    experience = resolved("salary_median", "none", [], noneNote("salary_median"));
  }

  /* ---- occupation group ---- */
  const occMajor = iscoMajorGroupForRole(roleId);
  const occRecords = records
    ? all
        .filter(
          (r) =>
            r.availability === "occupation" &&
            r.kind === "employment" &&
            r.isco08 === occMajor &&
            r.geo === "IN",
        )
        .sort((a, b) => Number(b.period) - Number(a.period))
    : occupationEmploymentRecords(roleId);
  const occupation: ResolvedMetric = occRecords.length
    ? resolved(
        "employment",
        "occupation",
        occRecords,
        `Employment is reported at ISCO-08 major group ${occMajor} (${ISCO08_MAJOR[occMajor ?? ""] ?? ""}) level — an occupational group, not this specific role.`,
      )
    : resolved("employment", "none", [], "No occupational classification or occupation-level employment data is mapped for this career.");

  /* ---- hiring activity (job-posting volume) ---- */
  const hiringRecords = forRole("hiring_postings");
  const hiring: ResolvedMetric = hiringRecords.length
    ? resolved(
        "hiring_postings",
        "role",
        hiringRecords,
        "Job postings matching this role's title on Jooble (India) at the snapshot date — posting volume at one aggregator, not total vacancies, employment or a hiring rate.",
      )
    : resolved("hiring_postings", "none", [], noneNote("hiring_postings"));

  const states: Availability[] = [salary.state as Availability, employment.state as Availability, skills.state as Availability, education.state as Availability, experience.state as Availability, occupation.state as Availability];
  const availability: Availability = states.includes("role") ? "role" : states.includes("industry") ? "industry" : states.includes("occupation") ? "occupation" : states.includes("proxy") ? "proxy" : "none";

  return { roleId, availability, salary, employment, skills, education, experience, occupation, hiring };
}

export function roleMapping(roleId: string) {
  return ROLE_MAPPINGS[roleId];
}
