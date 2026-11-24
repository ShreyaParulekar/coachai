import { describe, expect, it } from "vitest";
import { competencyOverlap, competencyTags, transferableSkillNames } from "@/data/skilllens/competencies";
import type { SkillDef } from "@/data/skilllens/types";

const s = (id: string, name: string, aliases: string[] = []): SkillDef => ({ id, name, weight: 2, aliases, resources: [] });

describe("competencyTags", () => {
  it("maps conceptually equivalent skills with different ids to shared competencies", () => {
    const research = competencyTags(s("user-research", "User research", ["usability testing", "interviews"]));
    const market = competencyTags(s("market-research", "Market research", ["surveys", "consumer insight"]));
    expect(research).toContain("research-methods");
    expect(market).toContain("research-methods");
  });

  it("maps communication variants to the communication competency", () => {
    const a = competencyTags(s("comm", "Communication", ["writing", "presentation"]));
    const b = competencyTags(s("stakeholder-comms", "Stakeholder communication", ["negotiation"]));
    expect(a).toContain("communication");
    expect(b).toContain("communication");
  });

  it("maps problem-solving and analytical skills to analytical-thinking", () => {
    expect(competencyTags(s("ps", "Problem solving", ["root cause"]))).toContain("analytical-thinking");
    expect(competencyTags(s("at", "Analytical thinking", ["critical thinking"]))).toContain("analytical-thinking");
  });

  it("keeps genuinely different skills distinct", () => {
    const paint = competencyTags(s("painting", "Oil painting technique", ["canvas", "brushwork"]));
    const weld = competencyTags(s("welding", "MIG welding", ["fabrication"]));
    expect(competencyOverlap([s("a", "Oil painting")], [s("b", "MIG welding")])).toBe(0);
    void paint;
    void weld;
  });

  it("does not treat every implementation skill as prototyping", () => {
    const proto = competencyTags(s("proto", "Prototyping", ["wireframes"]));
    const backend = competencyTags(s("api", "REST API development", ["endpoints"]));
    expect(proto).toContain("design-creative");
    expect(backend).toContain("technical-engineering");
    expect(proto).not.toEqual(backend);
  });
});

describe("transferableSkillNames", () => {
  it("finds equivalent skills across different profile ids", () => {
    // user-research and market-research are different skill ids sharing research-methods.
    const mine = [s("a", "User research", ["interviews"])];
    const other = [s("b", "Market research", ["surveys"])];
    expect(transferableSkillNames(mine, other)).toContain("Market research");
  });
});
