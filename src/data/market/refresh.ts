import { sources } from "@/data/sources";

/**
 * Snapshot freshness metadata for Industry Insights.
 *
 * All market data is served from checked-in static snapshots — there is NO
 * live API integration and NO scheduler in V1. Refresh is a manual,
 * reproducible pipeline:
 *
 *  - Stack Overflow 2025: scripts/data/process_so2025.py (annual survey)
 *  - ILOSTAT PLFS 2025:   annual official statistics — refetch via ILOSTAT SDMX API
 *  - World Bank WDI:      https://api.worldbank.org/v2/country/IN/indicator/{SL.SRV.EMPL.ZS|SL.UEM.TOTL.ZS}?format=json&date=2010:2025
 *  - Mappings:            node scripts/data/gen-mappings.mjs (after taxonomy changes)
 *
 * To schedule: run these commands from cron / CI on a cadence matching each
 * source's publication cycle. Failed refreshes must keep the last-known-good
 * snapshot — never commit partial output.
 *
 * Aggregate hiring-demand snapshot (India posting counts per role):
 *  - Jooble REST API: scripts/data/fetch_jooble_hiring.mjs; requires
 *    JOOBLE_API_KEY (region-locked per Jooble domain). Script-time only —
 *    the key is never used by the app server. Free plan: 100 requests/day/key.
 *  - Naukri/LinkedIn/Indeed: no compliant public API — do not scrape.
 *  - Adzuna job API: requires APP_ID/APP_KEY; commercial-use licence needed
 *    before any production use. Free tier is evaluation-only.
 *  Individual job listings/search are out of scope; only aggregate
 *  `hiring_postings` counts are stored.
 */
export type SnapshotMeta = {
  sourceId: keyof typeof sources;
  /** Reporting period of the underlying data. */
  period: string;
  /** When the snapshot file was retrieved/processed. */
  retrieved: string;
  /** How fresh the underlying source is (publication cadence). */
  cadence: "annual" | "survey" | "modelled-annual" | "static";
  refreshCommand: string;
};

export const SNAPSHOTS: SnapshotMeta[] = [
  {
    sourceId: "so-2025",
    period: "2025-05/2025-06",
    retrieved: "2026-11-05",
    cadence: "survey",
    refreshCommand: "python scripts/data/process_so2025.py",
  },
  {
    sourceId: "ilostat-plfs",
    period: "2025",
    retrieved: "2026-11-05",
    cadence: "annual",
    refreshCommand:
      "# ILOSTAT SDMX: re-fetch DF_EMP_TEMP_SEX_ECO_NB for IND.A..SEX_T. and regenerate src/data/generated/ilo-india-employment-2025.json",
  },
  {
    sourceId: "worldbank-services",
    period: "2010–2025",
    retrieved: "2026-11-21",
    cadence: "modelled-annual",
    refreshCommand:
      "curl 'https://api.worldbank.org/v2/country/IN/indicator/SL.SRV.EMPL.ZS?format=json&date=2010:2025&per_page=100'",
  },
  {
    sourceId: "worldbank-unemployment",
    period: "2010–2025",
    retrieved: "2026-11-21",
    cadence: "modelled-annual",
    refreshCommand:
      "curl 'https://api.worldbank.org/v2/country/IN/indicator/SL.UEM.TOTL.ZS?format=json&date=2010:2025&per_page=100'",
  },
];
