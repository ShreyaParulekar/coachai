import ilo from "@/data/generated/ilo-india-employment-2025.json";
import wbg from "@/data/generated/worldbank-global-labour.json";
import iloSec from "@/data/generated/ilostat-sector-employment.json";
import iloOcc from "@/data/generated/ilostat-occupation-groups.json";
import so from "@/data/generated/so2025-india.json";
import jooble from "@/data/generated/jooble-hiring-india.json";
import { SO_DEVTYPE_ROLE } from "./mappings";
import { allOccupationGroupRecords } from "./occupations";
import type { MetricRecord } from "./types";

type SkillBlock = { n_answered: number; items: { name: string; count: number; pct: number }[] };
type RoleProfile = {
  n: number;
  education: { level: string; pct: number }[];
  LanguageHaveWorkedWith: SkillBlock;
  WebframeHaveWorkedWith: SkillBlock;
  DatabaseHaveWorkedWith: SkillBlock;
  PlatformHaveWorkedWith: SkillBlock;
  salary_by_band_inr: { band: string; n: number; median_inr: number | null }[];
};

const SO_PERIOD = "2025-05/2025-06";
const SO_METHOD =
  "Stack Overflow Developer Survey 2025; employed professional developers; self-reported; India n=1,512, rest-of-world n=27,262 (excl. India)";
const profiles = so.role_profiles as Record<string, RoleProfile>;
const skills = so.skills as Record<string, SkillBlock>;
const BAND_LABEL: Record<string, string> = { "0-2": "0–2 yrs", "3-7": "3–7 yrs", "8-14": "8–14 yrs", "15+": "15+ yrs" };

const rec = (r: Omit<MetricRecord, "retrieved" | "published"> & { retrieved?: string; published?: string }): MetricRecord => ({
  ...r,
  retrieved: r.retrieved ?? "2026-11-05",
  published: r.published ?? (r.sourceId === "so-2025" ? "2025-07" : r.sourceId === "ilostat-plfs" ? "2025" : "2026-11"),
});

/* ------------------------------------------------------------------ */
/* Role-level records (availability "role")                            */
/* ------------------------------------------------------------------ */

const ROLE_RECORDS: MetricRecord[] = [];

// India-vs-ROW median pay by DevType x experience band (USD).
for (const d of so.dumbbell) {
  const roleId = SO_DEVTYPE_ROLE[d.role];
  if (!roleId) continue;
  for (const [geo, value, n] of [
    ["IN", d.india_median_usd, d.n_india],
    ["ROW", d.global_median_usd, d.n_global],
  ] as const) {
    ROLE_RECORDS.push(
      rec({
        id: `so-2025:salary_median:${geo}:${d.role}:${d.band}`,
        roleId,
        soDevType: d.role,
        geo,
        period: SO_PERIOD,
        kind: "salary_median",
        segment: BAND_LABEL[d.band] ?? d.band,
        value,
        unit: "USD",
        currency: "USD",
        n,
        availability: "role",
        sourceId: "so-2025",
        method: `${SO_METHOD}. Pair shown only with n>=20 (India) and n>=50 (rest of world).`,
      }),
    );
  }
}

// Per-role INR median pay by experience band + education + skill shares.
for (const [devType, p] of Object.entries(profiles)) {
  const roleId = SO_DEVTYPE_ROLE[devType];
  if (!roleId) continue;
  ROLE_RECORDS.push(
    rec({
      id: `so-2025:respondent_count:IN:all:${devType}`,
      roleId,
      soDevType: devType,
      geo: "IN",
      period: SO_PERIOD,
      kind: "respondent_count",
      value: p.n,
      unit: "count",
      n: p.n,
      availability: "role",
      sourceId: "so-2025",
      method: SO_METHOD,
    }),
  );
  for (const s of p.salary_by_band_inr) {
    ROLE_RECORDS.push(
      rec({
        id: `so-2025:salary_median:IN:${devType}:${s.band}`,
        roleId,
        soDevType: devType,
        geo: "IN",
        period: SO_PERIOD,
        kind: "salary_median",
        segment: BAND_LABEL[s.band] ?? s.band,
        value: s.median_inr,
        unit: "INR",
        currency: "INR",
        n: s.n,
        availability: "role",
        sourceId: "so-2025",
        method: `${SO_METHOD}. INR payers only; median suppressed below n=15.`,
      }),
    );
  }
  for (const e of p.education) {
    ROLE_RECORDS.push(
      rec({
        id: `so-2025:education_share:IN:${devType}:${e.level}`,
        roleId,
        soDevType: devType,
        geo: "IN",
        period: SO_PERIOD,
        kind: "education_share",
        segment: e.level,
        value: e.pct,
        unit: "pct",
        n: p.n,
        availability: "role",
        sourceId: "so-2025",
        method: `${SO_METHOD}. Share of role respondents reporting this education level.`,
      }),
    );
  }
  const blocks: [string, SkillBlock][] = [
    ["language", p.LanguageHaveWorkedWith],
    ["webframework", p.WebframeHaveWorkedWith],
    ["database", p.DatabaseHaveWorkedWith],
    ["platform", p.PlatformHaveWorkedWith],
  ];
  for (const [group, block] of blocks) {
    for (const item of block.items) {
      ROLE_RECORDS.push(
        rec({
          id: `so-2025:skill_share:IN:${devType}:${group}:${item.name}`,
          roleId,
          soDevType: devType,
          geo: "IN",
          period: SO_PERIOD,
          kind: "skill_share",
          segment: item.name,
          value: item.pct,
          unit: "pct",
          n: block.n_answered,
          availability: "role",
          sourceId: "so-2025",
          method: `${SO_METHOD}. Share of ${devType} respondents who used this in the past year — usage, not employer demand.`,
        }),
      );
    }
  }
}

/* ------------------------------------------------------------------ */
/* Cohort-level records (availability "proxy" — all surveyed devs)     */
/* ------------------------------------------------------------------ */

const COHORT_RECORDS: MetricRecord[] = [];

const SKILL_BLOCK_LABEL: Record<string, string> = {
  LanguageHaveWorkedWith: "language",
  WebframeHaveWorkedWith: "web framework",
  DatabaseHaveWorkedWith: "database",
  PlatformHaveWorkedWith: "platform/dev tool",
};
for (const [key, block] of Object.entries(skills)) {
  if (key === "LanguageWantToWorkWith") continue;
  const group = SKILL_BLOCK_LABEL[key] ?? key;
  for (const item of block.items) {
    COHORT_RECORDS.push(
      rec({
        id: `so-2025:skill_share:IN:cohort:${group}:${item.name}`,
        geo: "IN",
        period: SO_PERIOD,
        kind: "skill_share",
        segment: item.name,
        value: item.pct,
        unit: "pct",
        n: block.n_answered,
        availability: "proxy",
        sourceId: "so-2025",
        method: `${SO_METHOD}. All surveyed developers, not role-specific — technology usage, not hiring demand.`,
      }),
    );
  }
}

// INR salary distribution cohort (box plot source data).
for (const b of so.box_inr) {
  COHORT_RECORDS.push(
    rec({
      id: `so-2025:salary_distribution:IN:cohort:${b.band}`,
      geo: "IN",
      period: SO_PERIOD,
      kind: "salary_distribution",
      segment: BAND_LABEL[b.band] ?? b.band,
      value: b.median,
      unit: "INR",
      currency: "INR",
      n: b.n,
      availability: "proxy",
      sourceId: "so-2025",
      method: `${SO_METHOD}. Respondents paid in INR only (currency-conditioned subset); p5/q1/q3/p95 retained in the chart dataset.`,
    }),
  );
}

/* ------------------------------------------------------------------ */
/* Industry-level employment (availability "industry")                 */
/* ------------------------------------------------------------------ */
/* Replaced 2026-11-23: the single-year India-only ILOSTAT snapshot is   */
/* superseded by the multi-country, multi-year ILOSTAT sector file      */
/* (ilostat-sector-employment.json). Legacy `ilostat-plfs:employment:*` */
/* ids are deleted from Supabase during import — see lib/market/db.ts.  */

type SectorSnapshot = {
  retrieved: string;
  countries: Record<string, { iso3: string; name: string; data: Record<string, Record<string, number>> }>;
};
const SECTOR_SECTIONS: Record<string, { name: string; sector: string }> = {
  A: { name: "Agriculture, forestry and fishing", sector: "Agriculture" },
  B: { name: "Mining and quarrying", sector: "Industry" },
  C: { name: "Manufacturing", sector: "Industry" },
  D: { name: "Electricity, gas, steam and air conditioning", sector: "Industry" },
  E: { name: "Water supply, sewerage and waste management", sector: "Industry" },
  F: { name: "Construction", sector: "Industry" },
  G: { name: "Wholesale and retail trade; repair of vehicles", sector: "Services" },
  H: { name: "Transportation and storage", sector: "Services" },
  I: { name: "Accommodation and food services", sector: "Services" },
  J: { name: "Information and communication", sector: "Services" },
  K: { name: "Financial and insurance activities", sector: "Services" },
  L: { name: "Real estate activities", sector: "Services" },
  M: { name: "Professional, scientific and technical activities", sector: "Services" },
  N: { name: "Administrative and support services", sector: "Services" },
  O: { name: "Public administration and defence", sector: "Services" },
  P: { name: "Education", sector: "Services" },
  Q: { name: "Human health and social work", sector: "Services" },
  R: { name: "Arts, entertainment and recreation", sector: "Services" },
  S: { name: "Other service activities", sector: "Services" },
  T: { name: "Households as employers", sector: "Services" },
  U: { name: "Activities of extra-territorial organisations", sector: "Services" },
};

const EMPLOYMENT_RECORDS: MetricRecord[] = (
  Object.entries((iloSec as SectorSnapshot).countries) as [string, SectorSnapshot["countries"][string]][]
).flatMap(([geo, c]) =>
  Object.entries(c.data).flatMap(([code, byYear]) =>
    Object.entries(byYear).map(([year, value]) =>
      rec({
        id: `ilostat-sector:employment:${geo}:${code}:${year}`,
        isic4: code,
        geo,
        period: year,
        kind: "employment",
        segment:
          code === "TOTAL"
            ? "Total employment"
            : `${SECTOR_SECTIONS[code]?.name ?? code} (${SECTOR_SECTIONS[code]?.sector ?? ""})`,
        value,
        unit: "thousands",
        availability: "industry",
        sourceId: "ilostat-sector-employment",
        method:
          "ILOSTAT employment by economic activity (ISIC Rev.4), processed by the ILO from national labour force surveys; all persons; annual. Industry classification, not occupation. Reference periods vary by country.",
        retrieved: iloSec.retrieved,
      }),
    ),
  ),
);

export function recordsForRole(roleId: string, kind?: MetricRecord["kind"]): MetricRecord[] {
  return METRIC_RECORDS.filter((r) => r.roleId === roleId && (!kind || r.kind === kind));
}

export function cohortRecords(kind: MetricRecord["kind"]): MetricRecord[] {
  return METRIC_RECORDS.filter((r) => !r.roleId && r.kind === kind);
}

/** Employment records for one ISIC section in one geography, latest period first. */
export function employmentForIsic(isic: string | undefined, geo = "IN"): MetricRecord[] {
  return isic
    ? EMPLOYMENT_RECORDS.filter((r) => r.isic4 === isic && r.geo === geo).sort(
        (a, b) => Number(b.period) - Number(a.period),
      )
    : [];
}

export function isDevCohortRole(roleId: string): boolean {
  // Dev-cohort proxy applies to roles reachable through survey DevTypes.
  return Object.values(SO_DEVTYPE_ROLE).includes(roleId);
}

/* ------------------------------------------------------------------ */
/* Market trends datasets (industry/cohort level — not per-career)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* World Bank national indicators — normalized records                 */
/* ------------------------------------------------------------------ */

const WB_SOURCE: Record<string, MetricRecord["sourceId"]> = {
  agriculture_share: "worldbank-agriculture",
  industry_share: "worldbank-industry",
  services_share: "worldbank-services",
  unemployment_rate: "worldbank-unemployment",
  labour_force_participation: "worldbank-lfpr",
  youth_unemployment: "worldbank-youth-unemployment",
};

type WbgSnapshot = {
  retrieved: string;
  series: Record<
    string,
    { code: string; label: string; unit: string; countries: Record<string, { year: number; value: number }[]> }
  >;
};

/** World Bank WDI modelled ILO estimates — multi-country, 2010–2025. */
const WB_RECORDS: MetricRecord[] = (
  Object.entries((wbg as WbgSnapshot).series) as [string, WbgSnapshot["series"][string]][]
).flatMap(([key, series]) =>
  Object.entries(series.countries).flatMap(([geo, points]) =>
    points.map((p) =>
      rec({
        id: `worldbank:${key}:${geo}:${p.year}`,
        geo,
        period: String(p.year),
        kind: "indicator",
        segment: series.label,
        value: p.value,
        unit: "pct",
        availability: "national",
        sourceId: WB_SOURCE[key],
        method: `${series.label}. World Bank WDI modelled ILO estimate; annual observation; country-level indicator — not an occupational or industry statistic. Retrieved ${wbg.retrieved}.`,
        retrieved: wbg.retrieved,
        published: wbg.retrieved.slice(0, 7),
      }),
    ),
  ),
);

/** Normalized World Bank indicator records (availability "national"). */
export function wbIndicatorRecords(indicator?: string, geo?: string): MetricRecord[] {
  return WB_RECORDS.filter(
    (r) => (!indicator || r.id.startsWith(`worldbank:${indicator}:`)) && (!geo || r.geo === geo),
  );
}

/** Chart-facing series rebuilt FROM the normalized records — single source of truth. */
export const wbLabour = {
  services_share: {
    indicator: "SL.SRV.EMPL.ZS",
    label: "Employment in services (% of total employment), modelled ILO estimate",
    unit: "pct" as const,
    points: wbIndicatorRecords("services_share", "IN")
      .sort((a, b) => Number(a.period) - Number(b.period))
      .map((r) => ({ year: Number(r.period), value: r.value! })),
  },
  unemployment_rate: {
    indicator: "SL.UEM.TOTL.ZS",
    label: "Unemployment, total (% of total labour force), modelled ILO estimate",
    unit: "pct" as const,
    points: wbIndicatorRecords("unemployment_rate", "IN")
      .sort((a, b) => Number(a.period) - Number(b.period))
      .map((r) => ({ year: Number(r.period), value: r.value! })),
  },
};

/* ------------------------------------------------------------------ */
/* ISCO-08 major-group employment, multi-country (non-India geos)      */
/* India keeps its existing ilostat-occupation series (identical      */
/* values, verified) — no duplicate India records are emitted here.   */
/* ------------------------------------------------------------------ */

const OCC_GROUP_RECORDS: MetricRecord[] = (
  Object.entries((iloOcc as SectorSnapshot).countries) as [string, SectorSnapshot["countries"][string]][]
)
  .filter(([geo]) => geo !== "IN")
  .flatMap(([geo, c]) =>
    Object.entries(c.data).flatMap(([group, byYear]) =>
      group === "TOTAL"
        ? []
        : Object.entries(byYear).map(([year, value]) =>
            rec({
              id: `ilostat-occgroups:employment:${geo}:isco08-${group}:${year}`,
              isco08: group,
              geo,
              period: year,
              kind: "employment",
              segment: `ISCO-08 major group ${group}`,
              value,
              unit: "thousands",
              availability: "occupation",
              sourceId: "ilostat-occupation-groups",
              method:
                "ILOSTAT employment by occupation (ISCO-08 major group, 1-digit), processed by the ILO from national labour force surveys; all persons; annual. Occupational-group level, not unit-level occupations.",
              retrieved: iloOcc.retrieved,
            }),
          ),
    ),
  );

/**
 * Jooble India job-posting counts per role title — a licensed job-search API
 * snapshot. totalCount is postings MATCHING THE TITLE QUERY at fetch time:
 * posting volume at one aggregator, not vacancies, employment or a hiring
 * rate. Roles whose fetch failed have no record (missing stays missing).
 */
const JOOBLE_PERIOD = (jooble as { retrieved?: string | null }).retrieved ?? "snapshot";
const JOOBLE_RECORDS: MetricRecord[] = Object.entries(
  (jooble as { roles: Record<string, { title: string; totalCount: number | null; returned: number; error: string | null }> }).roles,
).flatMap(([roleId, r]) =>
  r.totalCount === null
    ? []
    : [
        rec({
          id: `jooble-hiring:hiring_postings:IN:${roleId}:${JOOBLE_PERIOD}`,
          roleId,
          geo: "IN",
          period: JOOBLE_PERIOD,
          kind: "hiring_postings",
          segment: r.title,
          value: r.totalCount,
          unit: "job_postings",
          n: r.returned,
          availability: "role",
          sourceId: "jooble-hiring",
          method:
            "Jooble job-search API: role title as keyword query, location=India; totalCount = postings matching the query at fetch time. Posting volume at one aggregator — not total vacancies, employment or a hiring rate; counts depend on query phrasing.",
          retrieved: JOOBLE_PERIOD,
        }),
      ],
);

export const METRIC_RECORDS: MetricRecord[] = [
  ...ROLE_RECORDS,
  ...COHORT_RECORDS,
  ...EMPLOYMENT_RECORDS,
  ...WB_RECORDS,
  ...OCC_GROUP_RECORDS,
  ...JOOBLE_RECORDS,
  // India ISCO-08 major groups (existing ilostat-occupation series).
  ...allOccupationGroupRecords(),
];

export const iloEmployment = {
  year: ilo.year,
  total: ilo.total as number,
  sections: ilo.sections as { code: string; name: string; sector: string; employed_thousands: number }[],
};

/** Language "want to work with" vs "used" gap — single-survey snapshot, not a trend. */
export function desiredVsUsed(top = 8) {
  const used = new Map((skills.LanguageHaveWorkedWith?.items ?? []).map((i) => [i.name, i.pct]));
  return (skills.LanguageWantToWorkWith?.items ?? []).slice(0, top).flatMap((i) => {
    const use = used.get(i.name);
    if (use === undefined) return [];
    return [{ name: i.name, want: i.pct, use, gap: Math.round((i.pct - use) * 10) / 10 }];
  });
}

export const SO_META = {
  period: SO_PERIOD,
  indiaRespondents: so.n_india_pro_employed as number,
  globalRespondents: so.n_global_pro_employed_excl_india as number,
};
