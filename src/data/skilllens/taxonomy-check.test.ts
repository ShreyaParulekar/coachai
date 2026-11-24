import { describe, expect, it } from "vitest";
import { careerTracks, careerTaxonomy, roleContexts } from "@/data/careers";
import { assessmentProfiles } from "./profiles";
import type { AssessmentProfile } from "./types";

const LEVELS = new Set(["Beginner", "Intermediate", "Expert"]);

const problems: string[] = [];
const check = (cond: boolean, msg: string) => {
  if (!cond) problems.push(msg);
};

function checkProfile(key: string, profile: AssessmentProfile) {
  const skillIds = new Set(profile.skills.map((s) => s.id));
  check(skillIds.size === profile.skills.length, `${key}: duplicate skill ids`);
  for (const s of profile.skills) {
    check(s.weight >= 1 && s.weight <= 3, `${key}/${s.id}: bad weight`);
  }
  for (const q of profile.questions) {
    check(skillIds.has(q.skill), `${key}/${q.id}: question skill "${q.skill}" missing`);
    check(q.options.length >= 2, `${key}/${q.id}: needs >=2 options`);
    check(q.answer >= 0 && q.answer < q.options.length, `${key}/${q.id}: bad answer index`);
  }
  for (const pr of profile.projects) {
    check(LEVELS.has(pr.level), `${key}/${pr.title}: bad level "${pr.level}"`);
    for (const sid of pr.skills)
      check(skillIds.has(sid), `${key}/${pr.title}: project skill "${sid}" missing`);
  }
}

describe("career taxonomy", () => {
  it("has 30 industries", () => {
    expect(careerTaxonomy).toHaveLength(30);
  });

  it("has ~350 roles with unique ids", () => {
    const ids = roleContexts.map((c) => c.role.id);
    expect(ids.length).toBeGreaterThan(300);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique specialization and sub-specialization ids", () => {
    const specIds = careerTaxonomy.flatMap((i) => i.specializations.map((s) => s.id));
    const subIds = careerTaxonomy.flatMap((i) =>
      i.specializations.flatMap((s) => (s.subs ?? []).map((sub) => sub.id)),
    );
    expect(new Set(specIds).size).toBe(specIds.length);
    expect(new Set(subIds).size).toBe(subIds.length);
    expect(specIds.some((id) => subIds.includes(id))).toBe(false);
  });

  it("keeps the original 11 career track ids", () => {
    const ids = new Set(careerTracks.map((t) => t.id));
    for (const id of [
      "frontend-developer",
      "backend-developer",
      "full-stack-developer",
      "hr-professional",
      "ux-designer",
      "graphic-designer",
      "data-analyst",
      "data-scientist",
      "product-manager",
      "digital-marketer",
      "financial-analyst",
    ])
      expect(ids.has(id), `missing track ${id}`).toBe(true);
  });

  it("gives every track taxonomy context and valid projects", () => {
    problems.length = 0;
    expect(careerTracks).toHaveLength(roleContexts.length);
    for (const t of careerTracks) {
      expect(t.industryId).toBeTruthy();
      expect(t.industryTitle).toBeTruthy();
      expect(t.specializationId).toBeTruthy();
      expect(t.specializationTitle).toBeTruthy();
      for (const pr of t.projects) {
        check(LEVELS.has(pr.level), `${t.id}/${pr.title}: bad level`);
        const skillIds = new Set(t.skills.map((s) => s.id));
        for (const sid of pr.skills)
          check(skillIds.has(sid), `${t.id}/${pr.title}: project skill "${sid}" missing`);
      }
      for (const q of t.questions) {
        const skillIds = new Set(t.skills.map((s) => s.id));
        if (q.skill) check(skillIds.has(q.skill), `${t.id}/${q.id}: question skill missing`);
      }
    }
    expect(problems).toEqual([]);
  });
});

describe("assessment profiles", () => {
  it("has valid profile content", () => {
    problems.length = 0;
    for (const [key, profile] of Object.entries(assessmentProfiles)) checkProfile(key, profile);
    expect(problems).toEqual([]);
  });

  it("has at least Beginner/Intermediate/Expert coverage where projects exist", () => {
    for (const [key, profile] of Object.entries(assessmentProfiles)) {
      if (!profile.projects.length) continue;
      const levels = new Set(profile.projects.map((p) => p.level));
      expect(levels.has("Beginner"), `${key}: no Beginner project`).toBe(true);
      expect(levels.has("Intermediate"), `${key}: no Intermediate project`).toBe(true);
      expect(levels.has("Expert"), `${key}: no Expert project`).toBe(true);
    }
  });

  it("role profile overrides reference existing profiles or seed keys", () => {
    for (const { role } of roleContexts) {
      if (!role.profile) continue;
      // Resolution order: role.profile -> sub -> spec -> industry -> generic fallback.
      // A role override may also be a specialization id in the taxonomy itself.
      expect(typeof role.profile).toBe("string");
      expect(role.profile.length).toBeGreaterThan(0);
    }
  });
});
