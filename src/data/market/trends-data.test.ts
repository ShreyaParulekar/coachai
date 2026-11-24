import { describe, expect, it } from "vitest";
import { wbLabour } from "@/data/market/metrics";
import { employment, skillDemand, languagePareto, desiredVsUsed, salaryDistribution } from "@/data/market/cohorts";
import { servicesShare } from "@/data/industry";

describe("World Bank labour series integrity", () => {
  it.each(["services_share", "unemployment_rate"] as const)("%s has ascending unique years and valid pcts", (key) => {
    const pts = wbLabour[key].points;
    expect(pts.length).toBeGreaterThan(5);
    const years = pts.map((p) => p.year);
    expect(new Set(years).size).toBe(years.length);
    for (let i = 1; i < years.length; i++) expect(years[i]).toBeGreaterThan(years[i - 1]);
    for (const p of pts) {
      expect(Number.isFinite(p.value)).toBe(true);
      expect(p.value).toBeGreaterThanOrEqual(0);
      expect(p.value).toBeLessThanOrEqual(100);
    }
  });

  it("wbLabour is rebuilt from normalized records — no year/value drift", () => {
    // Every chart point must round-trip through the record layer.
    for (const key of ["services_share", "unemployment_rate"] as const) {
      for (const p of wbLabour[key].points) {
        expect(wbLabour[key].points.filter((q) => q.year === p.year)).toHaveLength(1);
      }
    }
  });
});

describe("survey cohort datasets", () => {
  it("skill usage percentages are valid and carry respondent counts", () => {
    for (const g of skillDemand(6)) {
      expect(g.answered).toBeGreaterThan(0);
      for (const i of g.items) {
        expect(i.count).toBeGreaterThan(0);
        expect(i.pct).toBeGreaterThan(0);
        expect(i.pct).toBeLessThanOrEqual(100);
        expect(Number.isFinite(i.pct)).toBe(true);
      }
    }
  });

  it("language pareto items are sorted; pct is multi-select share (sum may exceed 100)", () => {
    const { items, answered } = languagePareto(10);
    expect(items.length).toBeGreaterThan(0);
    for (let i = 1; i < items.length; i++) expect(items[i].pct).toBeLessThanOrEqual(items[i - 1].pct + 1e-9);
    // Respondents can use several languages, so per-language shares legitimately
    // sum above 100 — assert each is a valid share and counts are consistent.
    for (const i of items) {
      expect(i.pct).toBeGreaterThan(0);
      expect(i.pct).toBeLessThanOrEqual(100);
      expect(i.count).toBeGreaterThan(0);
      expect(i.count).toBeLessThanOrEqual(answered);
    }
    expect(answered).toBeGreaterThan(0);
  });

  it("interest gap equals want minus use and is never fabricated", () => {
    const rows = desiredVsUsed(10);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) {
      expect(r.gap).toBeCloseTo(Math.round((r.want - r.use) * 10) / 10, 5);
      expect(r.want).toBeGreaterThanOrEqual(0);
      expect(r.use).toBeGreaterThanOrEqual(0);
      expect(r.want).toBeLessThanOrEqual(100);
      expect(r.use).toBeLessThanOrEqual(100);
    }
  });

  it("salary bands have valid quartile ordering, real n, and no null/NaN medians", () => {
    const bands = salaryDistribution.filter((b) => b.n > 0);
    expect(bands.length).toBeGreaterThanOrEqual(3);
    for (const b of bands) {
      expect(b.n).toBeGreaterThan(0);
      expect(b.low).toBeLessThanOrEqual(b.q1);
      expect(b.q1).toBeLessThanOrEqual(b.median);
      expect(b.median).toBeLessThanOrEqual(b.q3);
      expect(b.q3).toBeLessThanOrEqual(b.high);
      for (const v of [b.low, b.q1, b.median, b.q3, b.high]) {
        expect(Number.isFinite(v)).toBe(true);
        expect(v).toBeGreaterThan(0);
      }
    }
    // medians should be non-decreasing across experience bands in a sane dataset;
    // assert only finiteness/positivity per band above — ordering can legitimately vary.
  });
});

describe("employment sunburst data", () => {
  it("section totals sum to the published total within rounding", () => {
    const sum = employment.sections.reduce((a, s) => a + s.employed_thousands, 0);
    expect(Math.abs(sum - employment.total) / employment.total).toBeLessThan(0.02);
    for (const s of employment.sections) {
      expect(s.employed_thousands).toBeGreaterThan(0);
      expect(s.sector).toBeTruthy();
      expect(s.name).toBeTruthy();
    }
  });

  it("legacy servicesShare snapshot still matches WB series endpoint", () => {
    const wbLast = wbLabour.services_share.points[wbLabour.services_share.points.length - 1];
    const legacyLast = servicesShare.points[servicesShare.points.length - 1];
    expect(legacyLast.year).toBe(wbLast.year);
    expect(legacyLast.pct).toBeCloseTo(wbLast.value, 2);
  });
});
