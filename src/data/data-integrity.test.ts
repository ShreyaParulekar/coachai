import { describe, expect, it } from "vitest";
import { colleges } from "./colleges";
import { exams } from "./exams";
import {
  desiredVsUsed,
  roleInsights,
  salaryComparison,
  salaryDistribution,
  sectorTotals,
  employment,
} from "./industry";
import { sources } from "./sources";

describe("source-backed data", () => {
  it("links every exam and college to known sources", () => {
    for (const item of [...exams, ...colleges]) {
      expect(item.sources.length).toBeGreaterThan(0);
      for (const id of item.sources) expect(sources[id], `${item.slug} -> ${id}`).toBeDefined();
    }
  });

  it("uses https official links", () => {
    for (const s of Object.values(sources)) expect(s.url).toMatch(/^https:\/\//);
    for (const e of exams) expect(e.officialUrl).toMatch(/^https:\/\//);
  });

  it("only references existing exams from colleges", () => {
    const slugs = new Set(exams.map((e) => e.slug));
    for (const c of colleges) for (const p of c.programmes) for (const e of p.exams) expect(slugs.has(e)).toBe(true);
  });

  it("keeps dates valid and windows ordered", () => {
    for (const e of exams)
      for (const d of e.dates) {
        if (d.iso) expect(Number.isNaN(Date.parse(d.iso))).toBe(false);
        if (d.endIso) expect(d.endIso >= d.iso!).toBe(true);
      }
  });

  it("marks exams without a verified fee table instead of inventing one", () => {
    for (const e of exams) if (!e.fees) expect(e.unavailable?.some((u) => /fee/i.test(u)) || e.feeNote).toBeTruthy();
  });
});

describe("industry selectors", () => {
  it("sector totals add up to total employment", () => {
    const sum = sectorTotals().reduce((a, t) => a + t.value, 0);
    expect(Math.abs(sum - employment.total) / employment.total).toBeLessThan(0.01);
  });

  it("salary comparisons carry sample sizes above the published thresholds", () => {
    for (const r of salaryComparison) {
      expect(r.nIndia).toBeGreaterThanOrEqual(20);
      expect(r.nGlobal).toBeGreaterThanOrEqual(50);
    }
  });

  it("box plot quantiles are ordered", () => {
    for (const b of salaryDistribution)
      expect([b.low, b.q1, b.median, b.q3, b.high]).toEqual(
        [b.low, b.q1, b.median, b.q3, b.high].sort((x, y) => x - y),
      );
  });

  it("never reports a desired-vs-used gap for languages without usage data", () => {
    for (const d of desiredVsUsed(15)) expect(d.use).toBeGreaterThan(0);
  });

  it("exposes role profiles with respondents", () => {
    expect(roleInsights.length).toBeGreaterThan(3);
    for (const r of roleInsights) expect(r.respondents).toBeGreaterThan(0);
  });
});
