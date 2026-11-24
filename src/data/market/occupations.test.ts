import { describe, expect, it } from "vitest";
import { iscoMajorGroupForRole, occupationEmploymentRecords, occupationMappingCoverage, ISCO08_MAJOR } from "./occupations";
import { resolveCareerMarket } from "./resolver";
import { ROLE_MAPPINGS } from "./mappings";

describe("occupation mapping", () => {
  it("derives ISCO-08 major group from verified unit codes", () => {
    expect(iscoMajorGroupForRole("doctor")).toBe("2"); // 2211 → Professionals
    expect(iscoMajorGroupForRole("frontend-developer")).toBe("2"); // 2512 → Professionals
    expect(iscoMajorGroupForRole("firefighter")).toBe("5"); // 5411 → Services & sales
    expect(iscoMajorGroupForRole("army-officer")).toBeNull(); // code "0" has no major group
  });

  it("reports coverage without inventing mappings", () => {
    const c = occupationMappingCoverage();
    expect(c.total).toBe(Object.keys(ROLE_MAPPINGS).length);
    expect(c.withIsco08).toBeGreaterThan(0);
    expect(c.withOccupationData).toBeLessThanOrEqual(c.withIsco08);
    // every role with occupation data must have a real ISCO major group
    for (const id of Object.keys(ROLE_MAPPINGS)) {
      const g = iscoMajorGroupForRole(id);
      if (g !== null) expect(ISCO08_MAJOR[g]).toBeTruthy();
    }
  });
});

describe("occupation employment records", () => {
  it("returns annual India series for a mapped role, labelled as occupational group", () => {
    const recs = occupationEmploymentRecords("doctor");
    expect(recs.length).toBeGreaterThanOrEqual(3);
    expect(recs[0].availability).toBe("occupation");
    expect(recs[0].geo).toBe("IN");
    expect(recs[0].unit).toBe("thousands");
    expect(recs[0].sourceId).toBe("ilostat-occupation");
    expect(recs[0].method).toMatch(/major group/i);
    const years = recs.map((r) => Number(r.period));
    for (let i = 1; i < years.length; i++) expect(years[i]).toBeGreaterThan(years[i - 1]);
    for (const r of recs) expect(r.value).toBeGreaterThan(0);
  });

  it("returns empty for unmapped roles — never substitutes", () => {
    expect(occupationEmploymentRecords("army-officer")).toHaveLength(0);
    expect(occupationEmploymentRecords("not-a-role")).toHaveLength(0);
  });
});

describe("resolver occupation state", () => {
  it("doctor resolves occupation-group employment alongside industry employment", () => {
    const m = resolveCareerMarket("doctor");
    expect(m.occupation.state).toBe("occupation");
    expect(m.occupation.records.length).toBeGreaterThan(0);
    expect(m.employment.state).toBe("industry"); // both coexist, distinctly labelled
    expect(m.salary.state).toBe("none"); // occupation data does not leak into salary
  });

  it("unmapped role reports occupation as none", () => {
    const m = resolveCareerMarket("army-officer");
    expect(m.occupation.state).toBe("none");
    expect(m.occupation.records).toHaveLength(0);
  });

  it("frontend-developer keeps role-level availability", () => {
    const m = resolveCareerMarket("frontend-developer");
    expect(m.availability).toBe("role");
    expect(m.occupation.state).toBe("occupation");
  });
});
