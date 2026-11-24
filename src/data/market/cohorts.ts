import {
  employment,
  languagePareto,
  roleSkillLinks,
  salaryDistribution,
  skillDemand,
} from "@/data/industry";
import { desiredVsUsed, SO_META } from "./metrics";
import type { SourceId } from "@/data/sources";

/**
 * Aggregate cohort contract.
 *
 * The developer-survey charts (skills bubble, language ranking, role→skill
 * wheel, salary distribution, want-vs-use) describe WHOLE POPULATIONS —
 * e.g. "all employed professional developers in India" — never an individual
 * career. This module is the single, explicit contract for those datasets:
 * every aggregate export carries its population, geography, period, sample
 * size, source and methodology so charts and cards cannot mislabel scope.
 *
 * These datasets are intentionally NOT routed through resolveCareerMarket():
 * they are cohort-level by definition. Role-specific data comes only from
 * MetricRecords with a roleId.
 */

export type CohortScope = {
  id: string;
  /** Who the data describes — e.g. "Employed professional developers in India". */
  population: string;
  geography: string;
  /** Reporting period of the underlying data. */
  period: string;
  /** Respondents / observations behind the cohort. */
  sampleSize: number;
  sourceId: SourceId;
  methodology: string;
  /** "snapshot" = single survey wave, NOT a time series. */
  seriesKind: "snapshot" | "annual-series";
};

/** Stack Overflow 2025 — Indian employed professional developers. */
export const SO_DEV_COHORT_IN: CohortScope = {
  id: "so-2025-devs-in",
  population: "Employed professional developers in India (self-selected survey respondents)",
  geography: "India",
  period: SO_META.period,
  sampleSize: SO_META.indiaRespondents,
  sourceId: "so-2025",
  methodology:
    "Stack Overflow Developer Survey 2025; employed professional developers; self-reported; not a random labour-market sample. Technology figures are usage among respondents, not employer hiring demand.",
  seriesKind: "snapshot",
};

/** ILOSTAT — India's total employment by ISIC section, 2025. */
export const ILO_IN_EMPLOYMENT: CohortScope = {
  id: "ilostat-plfs-employment-2025",
  population: "All employed persons in India, by ISIC Rev.4 economic activity",
  geography: "India",
  period: String(employment.year),
  sampleSize: employment.total,
  sourceId: "ilostat-plfs",
  methodology:
    "ILOSTAT employment by sex and economic activity processed from India's PLFS microdata; ISIC section granularity — industry-level, not occupational.",
  seriesKind: "annual-series",
};

/** World Bank WDI — modelled national labour indicators, India, 2010–2025. */
export const WB_IN_LABOUR: CohortScope = {
  id: "worldbank-wdi-india-labour",
  population: "India national labour market (modelled ILO estimates)",
  geography: "India",
  period: "2010–2025",
  sampleSize: 0, // modelled indicator — no respondent sample
  sourceId: "worldbank-services",
  methodology:
    "World Bank World Development Indicators; modelled ILO estimates; annual observations; country-level — not occupational or industry statistics.",
  seriesKind: "annual-series",
};

/* ------------------------------------------------------------------ */
/* Aggregate datasets — same functions industry.ts already provided,  */
/* re-exported here so every consumer shares one contract module.     */
/* ------------------------------------------------------------------ */

export const aggregateData = {
  /** Top technologies by share of cohort usage. */
  skillDemand,
  /** Cumulative language-usage ranking. */
  languagePareto,
  /** Role→language links across the whole developer cohort. */
  roleSkillLinks,
  /** INR-paid salary distribution cohort. */
  salaryDistribution,
  /** Want-to-use vs currently-use language gap. */
  desiredVsUsed,
  /** ISIC employment sections (industry-level). */
  employment,
} as const;

export const COHORTS = [SO_DEV_COHORT_IN, ILO_IN_EMPLOYMENT, WB_IN_LABOUR] as const;

/** Named aggregate exports — re-export the imported bindings directly so no
 *  module-scope const shadows them (avoids TDZ inside aggregateData). */
export { skillDemand, languagePareto, roleSkillLinks, salaryDistribution, desiredVsUsed, employment };
