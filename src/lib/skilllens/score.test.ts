import { describe, expect, it } from "vitest";
import { careerTracks, getTrack, matchListedSkills, matchTrack } from "@/data/careers";
import { analyzeSkills, bandFor } from "./score";

const track = getTrack("data-analyst")!;
const all = (value: number) => Object.fromEntries(track.skills.map((s) => [s.id, value]));
const answersAll = (correct: boolean) =>
  Object.fromEntries(track.questions.map((q) => [q.id, correct ? q.answer : (q.answer + 1) % q.options.length]));

describe("analyzeSkills", () => {
  it("scores a confident, fully correct learner as ready with no gaps", () => {
    const r = analyzeSkills(track, all(3), answersAll(true));
    expect(r.readiness).toBe(100);
    expect(r.band).toBe("ready");
    expect(r.gaps).toHaveLength(0);
    expect(r.quiz).toMatchObject({ correct: 4, total: 4 });
  });

  it("scores a beginner as foundation and orders gaps by priority", () => {
    const r = analyzeSkills(track, all(0), answersAll(false));
    expect(r.readiness).toBe(0);
    expect(r.band).toBe("foundation");
    expect(r.gaps.length).toBe(track.skills.length);
    expect(r.gaps[0].priority).toBe("High");
    expect(r.gaps.at(-1)?.priority).not.toBe("High");
    expect(r.strengths).toHaveLength(0);
  });

  it("lets a scenario answer move the level of its skill", () => {
    const right = analyzeSkills(track, all(1), { "da-median": 1 }).skills.find((s) => s.id === "statistics")!;
    const wrong = analyzeSkills(track, all(1), { "da-median": 0 }).skills.find((s) => s.id === "statistics")!;
    expect(right.level).toBeGreaterThan(wrong.level);
    expect(right.quiz).toBe("correct");
    expect(wrong.quiz).toBe("incorrect");
  });

  it("ignores unknown skills and clamps invalid ratings", () => {
    const r = analyzeSkills(track, { ...all(2), unknown: 3, sql: 99 }, {});
    expect(r.skills.find((s) => s.id === "sql")?.rating).toBe(0);
    expect(r.skills.some((s) => s.id === "unknown")).toBe(false);
  });

  it("recommends projects and unique resources for the gaps", () => {
    const ratings = { ...all(3), sql: 0, visualisation: 0, communication: 0 };
    const r = analyzeSkills(track, ratings, {});
    expect(r.projects[0].title).toBe("Insight dashboard and write-up");
    expect(new Set(r.resources.map((x) => x.id)).size).toBe(r.resources.length);
    expect(r.resources.length).toBeLessThanOrEqual(6);
    expect(r.roadmap.length).toBeGreaterThanOrEqual(3);
    expect(r.narrative.source).toBe("rules");
  });

  it("uses fixed readiness bands", () => {
    expect([bandFor(39), bandFor(40), bandFor(69), bandFor(70)]).toEqual([
      "foundation",
      "developing",
      "developing",
      "ready",
    ]);
  });
});

describe("career tracks", () => {
  it("have valid questions, project skills and resources", () => {
    for (const t of careerTracks) {
      const ids = new Set(t.skills.map((s) => s.id));
      for (const q of t.questions) {
        expect(ids.has(q.skill)).toBe(true);
        expect(q.answer).toBeLessThan(q.options.length);
      }
      for (const p of t.projects) for (const s of p.skills) expect(ids.has(s)).toBe(true);
    }
  });

  it("match free-text roles and listed skills", () => {
    expect(matchTrack("UX Designer")?.id).toBe("ux-designer");
    expect(matchTrack("Aspiring front-end developer")?.id).toBe("frontend-developer");
    expect(matchTrack("Machine learning engineer")?.id).toBe("data-scientist");
    expect(matchTrack("Chartered accountant")?.id).toBe("accountant");
    expect(matchTrack("Underwater basket weaver")).toBeUndefined();
    expect(matchListedSkills(getTrack("ux-designer")!, ["Figma", "User research", "Cooking"])).toEqual([
      "research",
      "figma",
    ]);
  });
});
