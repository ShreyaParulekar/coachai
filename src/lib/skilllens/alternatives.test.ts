import { describe, expect, it } from "vitest";
import { getTrack } from "@/data/careers";
import { alternativeCandidates, rulesAlternatives, suggestAlternatives } from "./alternatives";

const ux = getTrack("ux-designer")!;
const pilot = getTrack("pilot")!;

describe("alternativeCandidates", () => {
  it("excludes the assessed role and returns ranked candidates", () => {
    const c = alternativeCandidates(ux);
    expect(c.length).toBeGreaterThan(10);
    expect(c.some((x) => x.id === "ux-designer")).toBe(false);
    expect(c[0].score).toBeGreaterThanOrEqual(c[c.length - 1].score);
  });

  it("stays within the selected industry only", () => {
    const candidates = alternativeCandidates(pilot, 200);
    expect(candidates.length).toBeGreaterThan(0);
    expect(new Set(candidates.map((c) => c.industryTitle)).size).toBe(1);
    expect(candidates[0].industryTitle).toBe(pilot.industryTitle);
  });

  it("ranks same-specialization roles above other industries", () => {
    const c = alternativeCandidates(ux);
    const firstOther = c.findIndex((x) => x.specializationTitle !== "UX/UI Design" || x.industryTitle !== ux.industryTitle);
    const specRoles = c.filter((x) => x.specializationTitle === "UX/UI Design" && x.industryTitle === ux.industryTitle);
    expect(specRoles.length).toBeGreaterThan(0);
    expect(firstOther).toBeGreaterThanOrEqual(specRoles.length);
  });

  it("attaches transferable skill names", () => {
    const c = alternativeCandidates(ux).find((x) => (x.sharedSkills?.length ?? 0) > 0);
    expect(c).toBeDefined();
    expect(c!.sharedSkills!.length).toBeGreaterThan(0);
  });
});

describe("suggestAlternatives", () => {
  it("falls back to deterministic rules when AI is not configured", async () => {
    const r = await suggestAlternatives(ux, {}, null);
    expect(r.aiConfigured).toBe(false);
    expect(r.source).toBe("rules");
    expect(r.alternatives.length).toBeGreaterThan(0);
    expect(r.alternatives.length).toBeLessThanOrEqual(5);
    for (const a of r.alternatives) {
      expect(a.id).not.toBe("ux-designer");
      expect(a.reason.length).toBeGreaterThan(0);
    }
  });

  it("keeps working when the AI provider fails", async () => {
    const failingFetch = async () => new Response("bad", { status: 500 });
    const r = await suggestAlternatives(ux, {}, { provider: "openai", model: "m", apiKey: "k" }, failingFetch as typeof fetch);
    expect(r.source).toBe("rules");
    expect(r.aiConfigured).toBe(true);
    expect(r.alternatives.length).toBeGreaterThan(0);
  });

  it("rulesAlternatives returns same-industry neighbours first", () => {
    const r = rulesAlternatives(pilot);
    expect(r.alternatives[0].industryTitle).toBe(pilot.industryTitle);
  });

  it("fallback includes personalised learnPath and B/I/E starter projects", () => {
    const a = rulesAlternatives(ux).alternatives[0];
    expect(a.learnPath!.length).toBeGreaterThanOrEqual(1);
    expect(a.projects?.length).toBeGreaterThanOrEqual(1);
    expect(a.projects!.every((p) => ["Beginner", "Intermediate", "Expert"].includes(p.level))).toBe(true);
    expect(a.differsFrom).toBeTruthy();
    expect(a.learnPath!.length).toBeGreaterThanOrEqual(1);
  });
});
