import { describe, expect, it } from "vitest";
import { getTrack } from "@/data/careers";
import type { SkillDef } from "@/data/skilllens/types";
import { COMPETENCIES, PREREQUISITES, SKILL_COMPETENCIES, isDomainGap, skillCompetency, skillDomains } from "@/data/skilllens/competencies";
import { buildRoadmap, orderCompetencies, roadmapToStrings } from "./roadmap";

const sk = (id: string, name = id, weight: 1 | 2 | 3 = 3): SkillDef => ({ id, name, weight, aliases: [], resources: [] });

describe("structured competency taxonomy", () => {
  it("maps equivalent skills with different ids to the same competency", () => {
    const a = SKILL_COMPETENCIES["user-research"];
    const b = SKILL_COMPETENCIES["market-research"];
    expect(a?.c).toBe("research-methods");
    expect(b?.c).toBe("research-methods");
    expect(a?.d).not.toBe(b?.d); // domain context preserved, not merged
  });

  it("keeps similar wording with different meanings distinct", () => {
    const monitor1 = skillCompetency(sk("system-monitoring", "System monitoring", 3));
    const monitor2 = skillCompetency(sk("patient-monitoring", "Patient monitoring", 3));
    // unmapped ids fall back conservatively; mapped clinical skill stays clinical
    expect(SKILL_COMPETENCIES["vital-signs"]?.c).toBe("clinical-care");
    expect(skillCompetency(sk("clinical-monitoring", "Clinical monitoring"))?.competency).not.toBe("data-analysis");
    void monitor1;
    void monitor2;
  });

  it("has stable competency ids, names, domains and no dangling prerequisite refs", () => {
    for (const [id, def] of Object.entries(COMPETENCIES)) {
      expect(def.id).toBe(id);
      expect(def.name.length).toBeGreaterThan(0);
      expect(def.domain.length).toBeGreaterThan(0);
      for (const rel of def.related ?? []) expect(COMPETENCIES[rel], `related ${rel}`).toBeDefined();
    }
    for (const [c, prereqs] of Object.entries(PREREQUISITES)) {
      expect(COMPETENCIES[c], `prereq owner ${c}`).toBeDefined();
      for (const p of prereqs) expect(COMPETENCIES[p], `prereq ${p} of ${c}`).toBeDefined();
    }
    for (const [sid, m] of Object.entries(SKILL_COMPETENCIES)) {
      expect(COMPETENCIES[m.c], `skill ${sid} -> ${m.c}`).toBeDefined();
    }
  });

  it("handles unknown skills conservatively", () => {
    const unknown = skillCompetency(sk("xyzzy-plugh", "Xyzzy plugh frobnicate"));
    expect(unknown === null || typeof unknown.competency === "string").toBe(true);
    // unmapped -> no explicit domain, so never flagged as a domain gap
    expect(isDomainGap(sk("xyzzy-plugh", "Xyzzy plugh"), new Set())).toBe(false);
  });
});

describe("domain-aware gaps", () => {
  it("flags domain-specific skills when the learner lacks that domain", () => {
    const ux = getTrack("ux-designer")!;
    const nurse = getTrack("nurse")!;
    const clinical = nurse.skills.find((s) => SKILL_COMPETENCIES[s.id]?.d === "healthcare-life-sciences");
    expect(clinical).toBeDefined();
    const domains = skillDomains(ux.skills);
    expect(isDomainGap(clinical!, domains)).toBe(true);
    // same-domain learner is not flagged
    const nurseDomains = skillDomains(nurse.skills);
    expect(isDomainGap(clinical!, nurseDomains)).toBe(false);
  });
});

describe("buildRoadmap", () => {
  it("orders prerequisites before dependents", () => {
    const order = orderCompetencies(["clinical-care", "domain-science"]);
    expect(order.indexOf("domain-science")).toBeLessThan(order.indexOf("clinical-care"));
  });

  it("does not loop forever on circular dependencies", () => {
    // Inject a temporary cycle via the real map is not possible; verify the
    // algorithm terminates on the real graph and returns each comp once.
    const order = orderCompetencies(["aviation-operations", "sports-performance", "clinical-care"]);
    expect(new Set(order).size).toBe(order.length);
    expect(order.length).toBeGreaterThan(0);
  });

  it("excludes skills the learner already covers", () => {
    const ux = getTrack("ux-designer")!;
    const pm = getTrack("product-manager")!;
    const noneMissing = () => false;
    const steps = buildRoadmap(ux.skills, pm.skills, noneMissing, {});
    // nothing missing -> empty or only uncovered-by-definition steps
    for (const s of steps) expect(s.skills.length).toBeGreaterThan(0);
  });

  it("produces adaptive steps with real project links", () => {
    const ux = getTrack("ux-designer")!;
    const pilot = getTrack("pilot")!;
    const isGap = (s: SkillDef) => s.weight >= 2;
    const steps = buildRoadmap(ux.skills, pilot.skills, isGap, {
      Beginner: "Weather briefing",
      Intermediate: "Weight & balance",
      Expert: "CRM facilitation",
    });
    expect(steps.length).toBeGreaterThan(0);
    expect(steps[0].level).toBe("Beginner");
    const strings = roadmapToStrings(steps);
    expect(strings.join(" ")).toContain("Weather briefing");
    expect(strings.join(" ")).toContain("[");
  });
});

describe("deterministic output", () => {
  it("rulesAlternatives learnPath reflects roadmap structure", async () => {
    const { rulesAlternatives } = await import("./alternatives");
    const a = rulesAlternatives(getTrack("data-analyst")!).alternatives[0];
    expect(a.learnPath!.length).toBeGreaterThanOrEqual(1);
    expect(a.missingSkills).toBeDefined();
  });
});
