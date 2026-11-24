import type { SourceId } from "@/data/sources";

/**
 * Normalized market-data model for Industry Insights.
 *
 * Every statistic shown in the module is a MetricRecord produced by the
 * processing pipeline (scripts/data/*) or derived deterministically in
 * metrics.ts from the checked-in snapshots. The frontend never computes
 * market statistics from raw survey rows.
 */

/**
 * Geography of a record. ISO 3166-1 alpha-2 country codes ("IN", "US", ...)
 * for country-level data; "ROW" = rest of world excluding India (SO global
 * cohort). Widened 2026-11-23 for multi-country labour datasets.
 */
export type Geo = "IN" | "ROW" | (string & {});

/**
 * Availability states. These must stay distinguishable end-to-end:
 *  - role:      actual data for the selected occupation
 *  - industry:  broader industry/sector data, clearly labelled
 *  - proxy:     defensible related cohort, explicitly identified
 *  - occupation: occupational-group level data (e.g. ISCO-08 major group),
 *                clearly labelled as broader than the specific role
 *  - national:  country-level labour-market indicator (e.g. World Bank WDI)
 *  - none:      no reliable data — never substituted
 */
export type Availability = "role" | "industry" | "proxy" | "occupation" | "national" | "none";

export type MetricKind =
  | "salary_median" // median pay for a role x segment (e.g. experience band)
  | "salary_distribution" // quartile distribution for a cohort
  | "employment" // headcount by classification
  | "skill_share" // share of respondents using/ wanting a technology
  | "education_share" // share of respondents at an education level
  | "respondent_count" // sample sizes / cohort counts
  | "indicator" // modelled national/regional indicator observation (one record per period)
  | "hiring_postings"; // job-posting volume matching a role query (licensed API snapshot)

export type MetricUnit = "USD" | "INR" | "count" | "thousands" | "pct" | "job_postings";

export type MetricRecord = {
  /** Deterministic id: `${sourceId}:${kind}:${geo}:${segment ?? "all"}:${period}`. */
  id: string;
  /** Taxonomy role id — set ONLY for role-specific records. */
  roleId?: string;
  /** Occupational classification references (verified codes only). */
  isco08?: string;
  esco?: string;
  /** Source-native identifier, e.g. Stack Overflow DevType. */
  soDevType?: string;
  /** ISIC Rev.4 section code for industry-level employment records. */
  isic4?: string;
  geo: Geo;
  /** Reporting period: "2025" for annual data, "2025-05/2025-06" for the SO survey window. */
  period: string;
  kind: MetricKind;
  /** Segment within the metric: experience band, skill name, education level, ISIC section. */
  segment?: string;
  /** null = measured but below the published sample threshold (insufficient). */
  value: number | null;
  unit: MetricUnit;
  currency?: "USD" | "INR";
  /** Respondent / observation count behind the value. Mandatory for survey data. */
  n?: number;
  availability: Exclude<Availability, "none">;
  sourceId: SourceId;
  /** Human-readable derivation shown in Sources & Methodology. */
  method: string;
  published?: string;
  retrieved?: string;
};

/** Result of resolving one metric kind for a role — always explicit, never silent. */
export type ResolvedMetric = {
  kind: MetricKind;
  state: Availability | "insufficient";
  records: MetricRecord[];
  /** Why this state applies, shown to users. */
  note?: string;
};

export type CareerMarket = {
  roleId: string;
  /** Best availability across all metric kinds. */
  availability: Availability;
  salary: ResolvedMetric;
  employment: ResolvedMetric;
  skills: ResolvedMetric;
  education: ResolvedMetric;
  experience: ResolvedMetric;
  /** Occupational-group employment (e.g. ISCO-08 major group), when mapped. */
  occupation: ResolvedMetric;
  /** Job-posting volume for this role title (licensed API snapshot), when available. */
  hiring?: ResolvedMetric;
};

/* ------------------------------------------------------------------ */
/* Career-to-occupation mapping                                        */
/* ------------------------------------------------------------------ */

export type MappingConfidence = "verified" | "probable" | "ambiguous" | "unmapped";

export type ClassificationRef = {
  system: "isco-08" | "esco" | "nco-2004" | "so-devtype" | "isic4";
  code: string;
};

export type RoleMapping = {
  classifications: ClassificationRef[];
  confidence: MappingConfidence;
  /** Why this mapping was chosen — shown for auditability. */
  rationale: string;
  /** Best-case data availability this mapping can support. */
  marketData: Availability;
};
