import { describe, expect, it } from "vitest";
import { roleContexts } from "@/data/careers";
import { ROLE_MAPPINGS } from "./mappings";
import { METRIC_RECORDS, recordsForRole, wbIndicatorRecords, wbLabour } from "./metrics";
import { COHORTS, SO_DEV_COHORT_IN, aggregateData } from "./cohorts";
import { resolveCareerMarket } from "./resolver";
import { ROLE_OPTIONS, searchRoles } from "./search";
import { sources } from "@/data/sources";

describe("career mappings", () => {
  it("has an explicit mapping record for every taxonomy role", () => {
    const ids = new Set(roleContexts.map((c) => c.role.id));
    expect(Object.keys(ROLE_MAPPINGS).length).toBe(ids.size);
    for (const id of ids) expect(ROLE_MAPPINGS[id], id).toBeDefined();
  });

  it("only uses verified classification codes", () => {
    for (const m of Object.values(ROLE_MAPPINGS)) {
      for (const c of m.classifications) {
        expect(c.system).toMatch(/isco-08|esco|nco-2004|so-devtype|isic4/);
        expect(c.code.length).toBeGreaterThan(0);
      }
      if (m.confidence !== "unmapped") expect(m.rationale.length).toBeGreaterThan(10);
    }
  });
});

describe("metric records", () => {
  it("every record resolves to a registered source", () => {
    for (const r of METRIC_RECORDS) expect(sources[r.sourceId], r.id).toBeDefined();
  });

  it("survey records carry sample sizes; valued records clear thresholds", () => {
    for (const r of METRIC_RECORDS.filter((r) => r.sourceId === "so-2025")) {
      expect(r.n, r.id).toBeDefined();
      if (r.value !== null) expect(r.n!, r.id).toBeGreaterThan(0);
    }
  });

  it("never emits a record for a different roleId", () => {
    for (const r of recordsForRole("frontend-developer")) expect(r.roleId).toBe("frontend-developer");
  });
});

describe("resolver availability states", () => {
  it("frontend-developer has role-level salary data", () => {
    const m = resolveCareerMarket("frontend-developer");
    expect(m.salary.state).toBe("role");
    expect(m.salary.records.some((r) => r.geo === "ROW")).toBe(true);
  });

  it("ux-designer has industry-level employment but no role salary", () => {
    const m = resolveCareerMarket("ux-designer");
    expect(m.salary.state).not.toBe("role");
    expect(m.employment.state).toBe("industry");
    expect(m.availability).not.toBe("none");
  });

  it("doctor shows industry-level data only", () => {
    const m = resolveCareerMarket("doctor");
    expect(m.salary.state).toBe("none");
    expect(m.employment.state).toBe("industry");
  });

  it("army-officer employment is industry-level via ISIC O", () => {
    const m = resolveCareerMarket("army-officer");
    expect(m.employment.state).toBe("industry");
    expect(m.employment.records[0].isic4).toBe("O");
  });

  it("a role in an unmapped industry reports none for employment", () => {
    const unmapped = roleContexts.find((c) => !Object.keys(ROLE_MAPPINGS).includes(c.role.id) || ROLE_MAPPINGS[c.role.id].marketData === "none");
    // find a role whose industry has no ISIC link
    const noIsic = roleContexts.find((c) => !["it-software","ai-data","cybersecurity","design-creative","healthcare-life-sciences","psychology-mental-health","education-research","science-mathematics","law-public-admin","defence-security","public-safety-emergency","hospitality-tourism","logistics-transport","finance-economics","marketing-communications","media-entertainment","business-management","agriculture-environment","sports-fitness","performing-arts","gaming-esports","fine-arts-crafts","social-community","writing-language"].includes(c.industry.id));
    if (noIsic) expect(resolveCareerMarket(noIsic.role.id).employment.state).toBe("none");
    expect(unmapped).toBeDefined();
  });

  it("never substitutes another career's records", () => {
    const m = resolveCareerMarket("journalist");
    for (const r of [...m.salary.records, ...m.skills.records, ...m.education.records]) {
      expect(r.roleId === undefined || r.roleId === "journalist").toBe(true);
    }
  });
});

describe("career search", () => {
  it("finds roles by alias without industry selection", () => {
    const hits = searchRoles("ux designer");
    expect(hits.some((h) => h.id === "ux-designer")).toBe(true);
  });

  it("returns context breadcrumbs for every option", () => {
    for (const o of ROLE_OPTIONS) {
      expect(o.title).toBeTruthy();
      expect(o.industryTitle).toBeTruthy();
    }
    expect(ROLE_OPTIONS.length).toBe(roleContexts.length);
  });

  it("returns empty for short queries", () => {
    expect(searchRoles("a")).toEqual([]);
  });

  it.each([
    ["ui/ux designer", "ux-designer"],
    ["UI-UX Designer", "ux-designer"],
    ["ux ui designer", "ux-designer"],
    ["frontend-developer", "frontend-developer"],
    ["front end developer", "frontend-developer"],
    ["data scientist", "data-scientist"],
    ["chartered accountant", null], // alias match may resolve to a finance role or none — must not throw
  ])("normalises punctuation/spacing for %s", (q, expected) => {
    const hits = searchRoles(q);
    if (expected) expect(hits[0]?.id).toBe(expected);
    else expect(Array.isArray(hits)).toBe(true);
  });
});

describe("world bank normalization", () => {
  it("emits one indicator record per annual observation per series per country", () => {
    const svc = wbIndicatorRecords("services_share");
    const unemp = wbIndicatorRecords("unemployment_rate");
    // 14 countries x 16 years (2010-2025)
    expect(svc.length).toBe(224);
    expect(unemp.length).toBe(224);
    expect(METRIC_RECORDS.filter((r) => r.kind === "indicator").length).toBe(1344);
  });

  it("preserves geography, period, unit, source and availability", () => {
    for (const r of wbIndicatorRecords()) {
      expect(r.geo).toMatch(/^[A-Z]{2}$/);
      expect(r.unit).toBe("pct");
      expect(r.availability).toBe("national");
      expect(r.roleId).toBeUndefined();
      expect(r.value).not.toBeNull();
      expect([
        "worldbank-services",
        "worldbank-unemployment",
        "worldbank-agriculture",
        "worldbank-industry",
        "worldbank-lfpr",
        "worldbank-youth-unemployment",
      ]).toContain(r.sourceId);
      expect(Number(r.period)).toBeGreaterThanOrEqual(2010);
      expect(Number(r.period)).toBeLessThanOrEqual(2025);
      expect(sources[r.sourceId]).toBeDefined();
    }
  });

  it("wbLabour chart series is derived from normalized records, ascending", () => {
    const pts = wbLabour.services_share.points;
    expect(pts.length).toBe(16);
    for (let i = 1; i < pts.length; i++) expect(pts[i].year).toBeGreaterThan(pts[i - 1].year);
    expect(pts[0].year).toBe(2010);
    expect(pts[pts.length - 1].year).toBe(2025);
  });

  it("national indicators never leak into career resolution", () => {
    const m = resolveCareerMarket("frontend-developer");
    for (const r of [...m.salary.records, ...m.skills.records, ...m.education.records, ...m.experience.records, ...m.employment.records]) {
      expect(r.kind).not.toBe("indicator");
      expect(r.availability).not.toBe("national");
    }
  });
});

describe("representative-career verification (regression)", () => {
  it("frontend-developer returns full role-level data with correct provenance", () => {
    const m = resolveCareerMarket("frontend-developer");
    expect(m.availability).toBe("role");
    expect(m.salary.state).toBe("role");
    expect(m.salary.records.some((r) => r.geo === "IN" && r.currency === "USD")).toBe(true);
    expect(m.salary.records.some((r) => r.geo === "ROW" && r.currency === "USD")).toBe(true);
    expect(m.employment.state).toBe("industry");
    expect(m.employment.records[0].isic4).toBe("J");
    expect(m.skills.state).toBe("role");
    expect(m.education.state).toBe("role");
    expect(m.experience.state).toBe("role");
    // insufficient-sample bands stay explicit nulls, never zero
    const nullBand = m.salary.records.find((r) => r.value === null);
    if (nullBand) expect(nullBand.n!).toBeLessThan(15);
  });

  it.each(["ux-designer", "doctor", "financial-analyst", "firefighter"] as const)(
    "%s shows industry employment only — no role/proxy stats leak",
    (id) => {
      const m = resolveCareerMarket(id);
      expect(m.availability).toBe("industry");
      expect(m.employment.state).toBe("industry");
      // multi-year series since 2026-11-23 — latest period first
      expect(m.employment.records.length).toBeGreaterThanOrEqual(5);
      expect(m.employment.records[0].period >= m.employment.records.at(-1)!.period).toBe(true);
      expect(m.salary.state).toBe("none");
      expect(m.skills.state).toBe("none");
      expect(m.education.state).toBe("none");
      expect(m.experience.state).toBe("none");
      // every returned record is employment-only and industry-scoped
      for (const s of [m.salary, m.skills, m.education, m.experience]) expect(s.records).toHaveLength(0);
      expect(m.employment.records[0].availability).toBe("industry");
      expect(m.employment.records[0].roleId).toBeUndefined();
    },
  );

  it("non-developer careers never receive developer-cohort proxy data", () => {
    for (const id of ["ux-designer", "doctor", "financial-analyst", "firefighter", "journalist", "army-officer", "pilot", "nurse"]) {
      const m = resolveCareerMarket(id);
      const all = [m.salary, m.skills, m.education, m.experience].flatMap((s) => s.records);
      expect(all.filter((r) => r.availability === "proxy" || r.sourceId === "so-2025")).toHaveLength(0);
    }
  });
});

describe("aggregate cohort contract", () => {
  it("every cohort declares population, geography, period, source and methodology", () => {
    for (const c of COHORTS) {
      expect(c.population.length).toBeGreaterThan(10);
      expect(c.geography).toBe("India");
      expect(c.period).toBeTruthy();
      expect(c.methodology.length).toBeGreaterThan(20);
      expect(sources[c.sourceId]).toBeDefined();
    }
  });

  it("developer cohort is a labelled snapshot, not a trend", () => {
    expect(SO_DEV_COHORT_IN.seriesKind).toBe("snapshot");
    expect(SO_DEV_COHORT_IN.sampleSize).toBeGreaterThan(1000);
    expect(SO_DEV_COHORT_IN.period).toBe("2025-05/2025-06");
  });

  it("aggregate datasets carry no individual-role identifiers", () => {
    // roleSkillLinks uses cohort role labels, not taxonomy roleIds.
    for (const l of aggregateData.roleSkillLinks.slice(0, 20)) {
      expect(l).not.toHaveProperty("roleId");
    }
    expect(aggregateData.skillDemand(3).length).toBeGreaterThan(0);
    expect(aggregateData.languagePareto(3).items.length).toBeGreaterThan(0);
    expect(aggregateData.salaryDistribution.length).toBeGreaterThan(0);
  });
});
