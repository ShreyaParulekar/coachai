import type { SkillDef } from "@/data/skilllens/types";
import { COMPETENCIES, PREREQUISITES, competencyName, competencyTags } from "@/data/skilllens/competencies";

/**
 * Dependency-aware learning roadmap. Orders the competencies a learner must
 * build (prerequisites first), detects circular dependencies, and links each
 * phase to the candidate career's real projects.
 */

export type RoadmapStep = {
  competency: string;
  competencyName: string;
  skills: string[];
  level: "Beginner" | "Intermediate" | "Expert";
  projectTitle?: string;
};

/** Topological order over competencies; cycles are broken deterministically. */
export function orderCompetencies(comps: string[]): string[] {
  const needed = new Set(comps);
  // Pull in prerequisites that are also required.
  const queue = [...comps];
  while (queue.length) {
    const c = queue.pop()!;
    for (const p of PREREQUISITES[c] ?? []) if (needed.has(p) && !queue.includes(p)) queue.push(p);
  }
  const out: string[] = [];
  const state = new Map<string, "visiting" | "done">();
  const visit = (c: string): void => {
    if (state.get(c) === "done" || !needed.has(c)) return;
    if (state.get(c) === "visiting") return; // cycle: skip edge, keep deterministic order
    state.set(c, "visiting");
    for (const p of PREREQUISITES[c] ?? []) visit(p);
    state.set(c, "done");
    out.push(c);
  };
  for (const c of [...needed].sort()) visit(c);
  return out;
}

/**
 * Build a roadmap from the learner's skills to the candidate's skills.
 * `missingSkills` are candidate skills (weight>=2) the learner has not covered;
 * prerequisite competencies are pulled in when the candidate also requires them.
 */
export function buildRoadmap(
  mine: SkillDef[],
  theirs: SkillDef[],
  isMissing: (skill: SkillDef) => boolean,
  projectTitles: { Beginner?: string; Intermediate?: string; Expert?: string },
): RoadmapStep[] {
  const myTags = new Set(mine.flatMap(competencyTags));
  const covered = (s: SkillDef) => competencyTags(s).some((t) => myTags.has(t)) && !isMissing(s);

  // Competencies required by missing skills + their prerequisites present in `theirs`.
  const compSkills = new Map<string, SkillDef[]>();
  for (const s of theirs) {
    for (const t of competencyTags(s)) {
      if (!compSkills.has(t)) compSkills.set(t, []);
      compSkills.get(t)!.push(s);
    }
  }

  const targetComps = new Set<string>();
  for (const s of theirs) {
    if (s.weight < 2 || covered(s)) continue;
    for (const t of competencyTags(s)) targetComps.add(t);
  }
  // Add prerequisite competencies that exist among the candidate's skills and are not mastered.
  for (const c of [...targetComps]) {
    for (const p of PREREQUISITES[c] ?? []) {
      const pSkills = compSkills.get(p) ?? [];
      if (pSkills.some((s) => s.weight >= 2 && !covered(s))) targetComps.add(p);
    }
  }
  if (!targetComps.size) return [];

  const order = orderCompetencies([...targetComps]);
  const perPhase = Math.ceil(order.length / 3) || 1;
  const levels: RoadmapStep["level"][] = ["Beginner", "Intermediate", "Expert"];
  const projectFor = (lv: RoadmapStep["level"]) => projectTitles[lv];

  return order.map((comp, i) => {
    const phase = Math.min(2, Math.floor(i / perPhase));
    const level = levels[phase];
    const skills = (compSkills.get(comp) ?? [])
      .filter((s) => s.weight >= 2 && !covered(s))
      .map((s) => s.name);
    return {
      competency: comp,
      competencyName: competencyName(comp),
      skills: [...new Set(skills)].slice(0, 4),
      level,
      projectTitle: projectFor(level),
    };
  }).filter((s) => s.skills.length > 0);
}

/** Serialize roadmap steps for the learnPath field. */
export function roadmapToStrings(steps: RoadmapStep[]): string[] {
  return steps.map((s, i) => {
    const prefix = `${i + 1}. [${s.level}] ${s.competencyName}`;
    const skills = s.skills.slice(0, 3).join(", ");
    const proj = s.projectTitle ? ` — project: "${s.projectTitle}"` : "";
    return `${prefix}: build ${skills}${skills ? "" : "foundational skills"}${proj}`;
  });
}

export { COMPETENCIES };
