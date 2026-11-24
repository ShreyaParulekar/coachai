import type { MetricRecord } from "./types";

/**
 * Market Trends aggregations — pure functions over normalized MetricRecords.
 * Shared by the /api/industry-insights/market/trends route (Supabase-backed)
 * and the bundled fallback path, so both origins produce identical shapes.
 *
 * Scope rule: Market Trends uses NON-ROLE records only (roleId unset) —
 * industry, occupation-group and national indicators. Role-level survey data
 * stays in Career Intelligence.
 */

export type TrendRecord = MetricRecord;

export function trendRecords(records: MetricRecord[]): MetricRecord[] {
  return records.filter((r) => !r.roleId && r.value !== null);
}

/* ---------------- ISIC sector employment ---------------- */

export type SectorPoint = { year: number; value: number };
export type SectorRow = {
  isic4: string;
  name: string;
  sector: "Agriculture" | "Industry" | "Services" | string;
  /** year -> thousands */
  points: SectorPoint[];
};

const ISIC_SECTOR: Record<string, string> = {
  A: "Agriculture",
  B: "Industry",
  C: "Industry",
  D: "Industry",
  E: "Industry",
  F: "Industry",
  G: "Services",
  H: "Services",
  I: "Services",
  J: "Services",
  K: "Services",
  L: "Services",
  M: "Services",
  N: "Services",
  O: "Services",
  P: "Services",
  Q: "Services",
  R: "Services",
  S: "Services",
  T: "Services",
  U: "Services",
};

function sectorName(segment: string | undefined, isic4: string): { name: string; sector: string } {
  const m = segment?.match(/^(.*) \((.*)\)$/);
  if (m) return { name: m[1], sector: m[2] };
  return { name: isic4, sector: ISIC_SECTOR[isic4] ?? "Other" };
}

/** Compact ISIC section labels for chart legends (full names live in tooltips/cards). */
export const ISIC_SHORT: Record<string, string> = {
  A: "Agriculture",
  B: "Mining",
  C: "Manufacturing",
  D: "Utilities",
  E: "Water & waste",
  F: "Construction",
  G: "Wholesale & retail trade",
  H: "Transportation & storage",
  I: "Accommodation & food",
  J: "Information & communication",
  K: "Financial services",
  L: "Real estate",
  M: "Professional services",
  N: "Admin & support services",
  O: "Public administration",
  P: "Education",
  Q: "Health & social work",
  R: "Arts & entertainment",
  S: "Other services",
  T: "Households as employers",
  U: "Extra-territorial",
};

export const isicShortName = (isic4: string) => ISIC_SHORT[isic4] ?? isic4;

/** ISIC section employment series for one geography (kind=employment, isic4 A–U). */
export function sectorEmployment(records: MetricRecord[], geo: string): SectorRow[] {
  const bySection = new Map<string, SectorRow>();
  for (const r of trendRecords(records)) {
    if (r.kind !== "employment" || r.geo !== geo || !r.isic4 || r.isic4 === "TOTAL") continue;
    if (!/^[A-U]$/.test(r.isic4)) continue;
    let row = bySection.get(r.isic4);
    if (!row) {
      const { name, sector } = sectorName(r.segment, r.isic4);
      row = { isic4: r.isic4, name, sector, points: [] };
      bySection.set(r.isic4, row);
    }
    row.points.push({ year: Number(r.period), value: r.value! });
  }
  for (const row of bySection.values()) row.points.sort((a, b) => a.year - b.year);
  return [...bySection.values()].sort((a, b) => b.points.at(-1)!.value - a.points.at(-1)!.value);
}

/**
 * Total employment (thousands) per year for one geography. Uses explicit
 * TOTAL records when present; otherwise sums ISIC section employment so
 * older single-year snapshots without a TOTAL row still work.
 */
export function employmentTotals(records: MetricRecord[], geo: string): SectorPoint[] {
  const explicit = trendRecords(records)
    .filter((r) => r.kind === "employment" && r.geo === geo && r.isic4 === "TOTAL")
    .map((r) => ({ year: Number(r.period), value: r.value! }));
  if (explicit.length) return explicit.sort((a, b) => a.year - b.year);

  const byYear = new Map<number, number>();
  for (const r of trendRecords(records)) {
    if (r.kind !== "employment" || r.geo !== geo || !r.isic4 || r.isic4 === "TOTAL") continue;
    if (!/^[A-U]$/.test(r.isic4)) continue;
    const y = Number(r.period);
    byYear.set(y, (byYear.get(y) ?? 0) + r.value!);
  }
  return [...byYear.entries()]
    .map(([year, value]) => ({ year, value }))
    .sort((a, b) => a.year - b.year);
}

/** Broad sector (Agriculture/Industry/Services) employment share series for one geo. */
export function sectorShareSeries(records: MetricRecord[], geo: string) {
  const totals = new Map(employmentTotals(records, geo).map((p) => [p.year, p.value]));
  const agg = new Map<string, Map<number, number>>();
  for (const row of sectorEmployment(records, geo)) {
    for (const p of row.points) {
      const m = agg.get(row.sector) ?? new Map<number, number>();
      m.set(p.year, (m.get(p.year) ?? 0) + p.value);
      agg.set(row.sector, m);
    }
  }
  const sectors = [...agg.entries()].map(([sector, m]) => ({
    sector,
    points: [...m.entries()]
      .filter(([y]) => totals.has(y))
      .map(([year, value]) => ({ year, share: (value / totals.get(year)!) * 100 }))
      .sort((a, b) => a.year - b.year),
  }));
  return sectors;
}

/* ---------------- WDI national indicators ---------------- */

export const WDI_KEYS = [
  "agriculture_share",
  "industry_share",
  "services_share",
  "unemployment_rate",
  "labour_force_participation",
  "youth_unemployment",
] as const;
export type WdiKey = (typeof WDI_KEYS)[number];

/** indicator key -> label, derived from record segments (single source). */
export function wdiLabels(records: MetricRecord[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const r of trendRecords(records)) {
    if (r.kind === "indicator" && r.id.startsWith("worldbank:")) {
      const key = r.id.split(":")[1];
      if (key && !out[key]) out[key] = r.segment ?? key;
    }
  }
  return out;
}

export function wdiSeries(records: MetricRecord[], key: WdiKey, geo: string): SectorPoint[] {
  return trendRecords(records)
    .filter((r) => r.id === `worldbank:${key}:${geo}` || r.id.startsWith(`worldbank:${key}:${geo}:`))
    .map((r) => ({ year: Number(r.period), value: r.value! }))
    .sort((a, b) => a.year - b.year);
}

/** Latest-year value per country for one indicator — country comparison rows. */
export function wdiLatestByCountry(records: MetricRecord[], key: WdiKey): { geo: string; year: number; value: number }[] {
  const latest = new Map<string, { year: number; value: number }>();
  for (const r of trendRecords(records)) {
    if (r.kind !== "indicator" || r.geo === "ROW") continue;
    const parts = r.id.split(":"); // worldbank:<key>:<geo>:<year>
    if (parts[1] !== key) continue;
    const cur = latest.get(r.geo);
    const year = Number(r.period);
    if (!cur || year > cur.year) latest.set(r.geo, { year, value: r.value! });
  }
  return [...latest.entries()].map(([geo, p]) => ({ geo, ...p })).sort((a, b) => b.value - a.value);
}

/** All geos that have any WDI indicator data. */
export function wdiCountries(records: MetricRecord[]): string[] {
  const set = new Set<string>();
  for (const r of trendRecords(records)) {
    if (r.kind === "indicator" && r.id.startsWith("worldbank:")) set.add(r.geo);
  }
  return [...set].sort();
}

/* ---------------- ISCO-08 occupation groups ---------------- */

export const ISCO08_MAJOR_NAMES: Record<string, string> = {
  "1": "Managers",
  "2": "Professionals",
  "3": "Technicians & associate professionals",
  "4": "Clerical support workers",
  "5": "Services & sales workers",
  "6": "Skilled agricultural workers",
  "7": "Craft & related trades workers",
  "8": "Plant & machine operators",
  "9": "Elementary occupations",
};

/** ISCO major-group employment series for one geo (India + other geos unified). */
export function occupationGroupSeries(records: MetricRecord[], geo: string, group: string): SectorPoint[] {
  return trendRecords(records)
    .filter(
      (r) =>
        r.kind === "employment" &&
        r.geo === geo &&
        r.availability === "occupation" &&
        r.isco08 === group,
    )
    .map((r) => ({ year: Number(r.period), value: r.value! }))
    .sort((a, b) => a.year - b.year);
}

export function occupationGroupsPresent(records: MetricRecord[], geo: string): string[] {
  const set = new Set<string>();
  for (const r of trendRecords(records)) {
    if (r.kind === "employment" && r.geo === geo && r.availability === "occupation" && r.isco08) {
      set.add(r.isco08);
    }
  }
  return [...set].sort();
}

/** Observed change between first and last year per group — NOT a forecast. */
export function occupationGroupChange(records: MetricRecord[], geo: string) {
  return occupationGroupsPresent(records, geo)
    .map((g) => {
      const pts = occupationGroupSeries(records, geo, g);
      if (pts.length < 2) return null;
      const first = pts[0];
      const last = pts[pts.length - 1];
      return {
        group: g,
        name: ISCO08_MAJOR_NAMES[g] ?? g,
        fromYear: first.year,
        toYear: last.year,
        from: first.value,
        to: last.value,
        absChange: last.value - first.value,
        pctChange: ((last.value - first.value) / first.value) * 100,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.pctChange - a.pctChange);
}

/**
 * Observed % change in employment per ISIC section between the first and
 * last observed years — historical change, NOT a forecast. Sections with a
 * single observation are excluded.
 */
export function sectorGrowthChange(records: MetricRecord[], geo: string) {
  return sectorEmployment(records, geo)
    .map((s) => {
      const pts = s.points;
      if (pts.length < 2) return null;
      const first = pts[0];
      const last = pts[pts.length - 1];
      return {
        isic4: s.isic4,
        name: s.name,
        sector: s.sector,
        fromYear: first.year,
        toYear: last.year,
        from: first.value,
        to: last.value,
        absChange: last.value - first.value,
        pctChange: ((last.value - first.value) / first.value) * 100,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.pctChange - a.pctChange);
}

/* ---------------- freshness ---------------- */

/** Oldest retrieval date across trend records (ISO date). */
export function oldestRetrieved(records: MetricRecord[]): string | null {
  const dates = records.map((r) => r.retrieved).filter((d): d is string => !!d).sort();
  return dates[0] ?? null;
}

/** A snapshot older than ~18 months is flagged stale (annual sources). */
export function isStale(retrieved: string | null, now = new Date()): boolean {
  if (!retrieved) return true;
  const t = Date.parse(`${retrieved}T00:00:00Z`);
  if (Number.isNaN(t)) return true;
  return now.getTime() - t > 548 * 24 * 60 * 60 * 1000;
}
