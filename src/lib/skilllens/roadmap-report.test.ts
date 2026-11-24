import { describe, expect, it } from "vitest";
import { getTrack } from "@/data/careers";
import { analyzeSkills, type Ratings } from "./score";

const ratingsFor = (id: string, n: number): Ratings => {
  const t = getTrack(id)!;
  return Object.fromEntries(t.skills.map((s) => [s.id, n]));
};
const roadmapText = (id: string, ratings?: Ratings) => {
  const t = getTrack(id)!;
  const r = analyzeSkills(t, ratings ?? ratingsFor(id, 1), {});
  return r.roadmap.map((s) => `${s.title} | ${s.focus.join(" ; ")} | ${s.outcome}`).join("\n");
};

describe("career-specific roadmaps", () => {
  it("produces substantially different roadmaps for unrelated careers", () => {
    const ux = roadmapText("ux-designer");
    const defence = roadmapText("army-officer");
    expect(ux).not.toBe(defence);
    // titles and project names must be track-specific
    const uxTrack = getTrack("ux-designer")!;
    const defTrack = getTrack("army-officer")!;
    expect(ux).toContain(uxTrack.projects[0].title.split(" ")[0]);
    expect(defence).toContain(defTrack.projects[0].title.split(" ")[0]);
  });

  it("journalist and game designer roadmaps differ", () => {
    expect(roadmapText("journalist")).not.toBe(roadmapText("level-designer"));
  });

  it("low-rated skills drive roadmap priorities", () => {
    const t = getTrack("data-analyst")!;
    const ratings: Ratings = Object.fromEntries(t.skills.map((s) => [s.id, 3]));
    const weakest = t.skills.reduce((a, b) => (a.weight >= b.weight ? a : b));
    ratings[weakest.id] = 0;
    const r = analyzeSkills(t, ratings, {});
    const text = r.roadmap.map((s) => s.focus.join(" ")).join(" ");
    expect(text).toContain(weakest.name);
  });

  it("does not repeat strong skills as foundation gaps", () => {
    const t = getTrack("data-analyst")!;
    const ratings: Ratings = Object.fromEntries(t.skills.map((s) => [s.id, 3]));
    const r = analyzeSkills(t, ratings, {});
    const foundation = r.roadmap[0];
    expect(foundation.focus.join(" ")).not.toContain("gaps");
    expect(foundation.title.toLowerCase()).toContain("strengthen");
  });

  it("uses the track's real projects, not generic ones", () => {
    const t = getTrack("ux-designer")!;
    const r = analyzeSkills(t, ratingsFor("ux-designer", 1), {});
    const titles = r.roadmap.map((s) => s.title).join(" ");
    const projectTitles = t.projects.map((p) => p.title);
    expect(projectTitles.some((pt) => titles.includes(pt))).toBe(true);
    expect(titles).not.toContain("Show your work");
    expect(titles).not.toContain("Close your priority gaps");
    expect(titles).not.toContain("Build a guided project");
  });

  it("different assessments of the same role change priorities", () => {
    const t = getTrack("data-analyst")!;
    const low = Object.fromEntries(t.skills.map((s) => [s.id, 0]));
    const high = Object.fromEntries(t.skills.map((s) => [s.id, 3]));
    const a = analyzeSkills(t, low, {}).roadmap.map((s) => s.title).join("|");
    const b = analyzeSkills(t, high, {}).roadmap.map((s) => s.title).join("|");
    expect(a).not.toBe(b);
  });

  it("is deterministic for identical inputs", () => {
    const t = getTrack("journalist")!;
    const ratings = ratingsFor("journalist", 2);
    const a = analyzeSkills(t, ratings, {}).roadmap;
    const b = analyzeSkills(t, ratings, {}).roadmap;
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });
});
