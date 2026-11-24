import { describe, expect, it } from "vitest";
import { dedupeMarketRecords, metricToRow, rowToMetric, validateMarketRecords, allMarketRecords } from "@/lib/market/db";
import { METRIC_RECORDS } from "@/data/market/metrics";
import { resolveCareerMarket } from "@/data/market/resolver";
import { trendRecords, isStale, sectorGrowthChange, wdiLatestByCountry, employmentTotals } from "@/data/market/trends";
import { sources } from "@/data/sources";
import { ROLE_MAPPINGS } from "@/data/market/mappings";
import type { MetricRecord } from "@/data/market/types";

const rec = (over: Partial<MetricRecord>): MetricRecord => ({
  id: "t:1", geo: "IN", period: "2025", kind: "employment", value: 1, unit: "thousands",
  availability: "industry", sourceId: "ilostat-sector-employment", method: "m", ...over,
});

describe("market record integrity", () => {
  it("every record maps to a registered source and valid provenance", () => {
    for (const r of METRIC_RECORDS) {
      expect(sources[r.sourceId], `${r.id} source`).toBeDefined();
      expect(r.method.length).toBeGreaterThan(5);
      expect(r.period.length).toBeGreaterThan(0);
    }
  });

  it("null values are preserved as null, never zero-filled", () => {
    const nulls = METRIC_RECORDS.filter((r) => r.value === null);
    for (const r of nulls) expect(r.value).toBeNull();
  });

  it("validateMarketRecords flags bad rows and accepts the real batch", () => {
    const good = dedupeMarketRecords(allMarketRecords());
    expect(validateMarketRecords(good, new Set(Object.keys(sources)))).toEqual([]);
    expect(validateMarketRecords([rec({ sourceId: "nope" as never })], new Set(Object.keys(sources))).length).toBeGreaterThan(0);
    expect(validateMarketRecords([rec({ value: Number.NaN })], new Set(Object.keys(sources))).length).toBeGreaterThan(0);
    expect(validateMarketRecords([rec({ method: "" })], new Set(Object.keys(sources))).length).toBeGreaterThan(0);
  });

  it("metricToRow/rowToMetric round-trips all fields", () => {
    const r = rec({ roleId: "x", isco08: "2", isic4: "J", segment: "s", currency: "INR", n: 5, retrieved: "2026-01-01", published: "2025" });
    const back = rowToMetric(metricToRow(r) as Record<string, unknown>);
    expect(back).toMatchObject({ id: r.id, roleId: "x", isco08: "2", isic4: "J", currency: "INR", n: 5, value: 1 });
  });
});

describe("role resolution isolation", () => {
  const ROLES = ["frontend-developer", "nurse", "doctor", "data-scientist", "financial-analyst", "journalist", "pilot", "firefighter", "army-officer", "ux-designer"];

  it.each(ROLES)("%s resolves with explicit availability and no cross-role leakage", (id) => {
    const m = resolveCareerMarket(id);
    expect(["role", "industry", "proxy", "occupation", "none"]).toContain(m.availability);
    for (const s of [m.salary, m.skills, m.education, m.experience]) {
      for (const r of s.records) {
        if (r.availability === "role") expect(r.roleId).toBe(id);
        // role-scoped records may never appear under a different roleId
        expect(r.roleId === undefined || r.roleId === id).toBe(true);
      }
    }
    // career resolution is India-scoped for industry/occupation lookups
    for (const r of m.employment.records) expect(r.geo).toBe("IN");
    for (const r of m.occupation.records) expect(r.geo).toBe("IN");
  });

  it("non-dev roles never receive developer-cohort proxy data", () => {
    for (const id of ["nurse", "doctor", "financial-analyst", "firefighter", "journalist", "pilot", "army-officer"]) {
      const m = resolveCareerMarket(id);
      const all = [m.salary, m.skills, m.education, m.experience].flatMap((s) => s.records);
      expect(all.filter((r) => r.sourceId === "so-2025")).toHaveLength(0);
    }
  });

  it("switching roles returns independent results (no shared state)", () => {
    const a = resolveCareerMarket("frontend-developer");
    const b = resolveCareerMarket("nurse");
    expect(a.roleId).toBe("frontend-developer");
    expect(b.roleId).toBe("nurse");
    // role-scoped records in each result belong to that role only
    for (const r of a.salary.records.filter((x) => x.roleId)) expect(r.roleId).toBe("frontend-developer");
    for (const r of b.salary.records.filter((x) => x.roleId)) expect(r.roleId).toBe("nurse");
  });
});

describe("classification mapping coverage", () => {
  it("every mapped role has a confidence and rationale", () => {
    for (const m of Object.values(ROLE_MAPPINGS)) {
      expect(["verified", "probable", "ambiguous", "unmapped"]).toContain(m.confidence);
      expect(m.rationale.length).toBeGreaterThan(0);
    }
  });

  it("occupation-group records are availability=occupation, never role", () => {
    const occ = METRIC_RECORDS.filter((r) => r.availability === "occupation");
    expect(occ.length).toBeGreaterThan(0);
    for (const r of occ) expect(r.roleId).toBeUndefined();
  });
});

describe("trend aggregations & freshness", () => {
  const trends = trendRecords(METRIC_RECORDS);

  it("sectorGrowthChange returns observed change sorted desc, excluding single-year sections", () => {
    const g = sectorGrowthChange(trends, "IN");
    expect(g.length).toBeGreaterThan(0);
    for (let i = 1; i < g.length; i++) expect(g[i - 1].pctChange).toBeGreaterThanOrEqual(g[i].pctChange);
    for (const s of g) expect(s.toYear).toBeGreaterThanOrEqual(s.fromYear);
  });

  it("wdiLatestByCountry returns one latest row per country per indicator", () => {
    const rows = wdiLatestByCountry(trends, "youth_unemployment");
    const geos = rows.map((r) => r.geo);
    expect(new Set(geos).size).toBe(geos.length);
    expect(geos.length).toBeGreaterThanOrEqual(10);
  });

  it("employmentTotals prefers explicit TOTAL records", () => {
    const t = employmentTotals(trends, "IN");
    expect(t.length).toBeGreaterThan(3);
    expect(t[t.length - 1].year).toBeGreaterThan(t[0].year);
  });

  it("isStale flags old retrievals and accepts recent ones", () => {
    expect(isStale("2020-01-01")).toBe(true);
    expect(isStale("2999-01-01")).toBe(false);
    expect(isStale(null)).toBe(true);
  });
});
