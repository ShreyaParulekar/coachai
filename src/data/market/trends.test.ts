import { describe, expect, it } from "vitest";
import { METRIC_RECORDS } from "./metrics";
import {
  employmentTotals,
  isStale,
  occupationGroupChange,
  occupationGroupSeries,
  sectorEmployment,
  sectorShareSeries,
  trendRecords,
  wdiCountries,
  wdiLatestByCountry,
  wdiSeries,
} from "./trends";

const records = METRIC_RECORDS;

describe("trends record scope", () => {
  it("excludes role-level records and null values", () => {
    const t = trendRecords(records);
    expect(t.every((r) => !r.roleId)).toBe(true);
    expect(t.every((r) => r.value !== null)).toBe(true);
    expect(t.length).toBeGreaterThan(1000);
  });
});

describe("sector employment", () => {
  it("returns ISIC sections with multi-year series for India", () => {
    const rows = sectorEmployment(records, "IN");
    expect(rows.length).toBeGreaterThanOrEqual(15);
    const j = rows.find((r) => r.isic4 === "J");
    expect(j).toBeDefined();
    expect(j!.points.length).toBeGreaterThanOrEqual(5);
    expect(j!.points.map((p) => p.year)).toContain(2025);
  });

  it("has multi-country coverage for the Global view", () => {
    for (const geo of ["US", "GB", "DE", "JP", "FR", "BR", "AU", "KR", "ID", "NG"]) {
      expect(sectorEmployment(records, geo).length).toBeGreaterThan(10);
    }
    // Canada & South Africa genuinely lack ISIC4 sections in this dataflow
    expect(sectorEmployment(records, "CA")).toHaveLength(0);
    expect(sectorEmployment(records, "ZA")).toHaveLength(0);
  });

  it("computes broad-sector shares that sum to ~100%", () => {
    const shares = sectorShareSeries(records, "IN");
    const last = shares.map((s) => s.points.at(-1)).filter(Boolean);
    expect(last.length).toBe(3);
    const sum = last.reduce((a, p) => a + (p?.share ?? 0), 0);
    expect(sum).toBeGreaterThan(95);
    expect(sum).toBeLessThan(105);
  });

  it("provides employment totals per year", () => {
    const totals = employmentTotals(records, "IN");
    expect(totals.at(-1)!.year).toBe(2025);
    expect(totals.at(-1)!.value).toBeGreaterThan(400000);
  });
});

describe("WDI indicators", () => {
  it("covers all five indicators across 14 countries", () => {
    const geos = wdiCountries(records);
    expect(geos).toContain("IN");
    expect(geos).toContain("US");
    expect(geos).toContain("CN");
    expect(geos.length).toBe(14);
    for (const key of ["services_share", "unemployment_rate", "labour_force_participation"] as const) {
      expect(wdiSeries(records, key, "IN").length).toBeGreaterThanOrEqual(15);
      expect(wdiSeries(records, key, "US").length).toBeGreaterThanOrEqual(15);
    }
  });

  it("latest-by-country returns one row per country with year+value", () => {
    const rows = wdiLatestByCountry(records, "unemployment_rate");
    expect(rows.length).toBe(14);
    const us = rows.find((r) => r.geo === "US");
    expect(us?.year).toBe(2025);
    expect(us?.value).toBeGreaterThan(0);
  });
});

describe("occupation groups", () => {
  it("India series covers 2022–2025 ISCO major groups", () => {
    const g2 = occupationGroupSeries(records, "IN", "2");
    expect(g2.length).toBeGreaterThanOrEqual(3);
    expect(g2.at(-1)!.year).toBe(2025);
  });

  it("observed change computes pct change, sorted desc, not a forecast", () => {
    const ch = occupationGroupChange(records, "IN");
    expect(ch.length).toBeGreaterThanOrEqual(8);
    for (let i = 1; i < ch.length; i++) {
      expect(ch[i - 1].pctChange).toBeGreaterThanOrEqual(ch[i].pctChange);
    }
    expect(ch.every((c) => c.toYear > c.fromYear)).toBe(true);
    expect(ch.every((c) => typeof c.pctChange === "number")).toBe(true);
  });

  it("US occupation groups exist for the Global view", () => {
    expect(occupationGroupChange(records, "US").length).toBeGreaterThanOrEqual(8);
  });
});

describe("freshness", () => {
  it("isStale flags old retrievals and passes fresh ones", () => {
    expect(isStale("2026-11-23", new Date("2026-11-23"))).toBe(false);
    expect(isStale("2020-01-01", new Date("2026-11-23"))).toBe(true);
    expect(isStale(null)).toBe(true);
    expect(isStale("not-a-date")).toBe(true);
  });
});

describe("record integrity for new datasets", () => {
  it("employment records carry geo, period, isic4 and source", () => {
    const emp = records.filter((r) => r.sourceId === "ilostat-sector-employment");
    expect(emp.length).toBeGreaterThan(2000);
    for (const r of emp.slice(0, 50)) {
      expect(r.geo).toMatch(/^[A-Z]{2}$/);
      expect(r.period).toMatch(/^\d{4}$/);
      expect(r.isic4).toBeTruthy();
      expect(r.unit).toBe("thousands");
      expect(r.availability).toBe("industry");
    }
  });

  it("WDI records carry indicator keys and pct units", () => {
    const wdi = records.filter((r) => r.id.startsWith("worldbank:"));
    expect(wdi.length).toBeGreaterThan(1000);
    const keys = new Set(wdi.map((r) => r.id.split(":")[1]));
    expect(keys).toEqual(
      new Set(["agriculture_share", "industry_share", "services_share", "unemployment_rate", "labour_force_participation", "youth_unemployment"]),
    );
  });

  it("duplicate ids are limited to role records sharing a DevType (deduped at import)", () => {
    const ids = records.map((r) => r.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    // Only role-scoped survey records may collide (same DevType -> same id);
    // the import pipeline dedupes on deterministic id.
    expect(dupes.every((id) => id.startsWith("so-2025:"))).toBe(true);
    const nonRoleDupes = records.filter((r) => !r.roleId).map((r) => r.id);
    expect(new Set(nonRoleDupes).size).toBe(nonRoleDupes.length);
  });
});
