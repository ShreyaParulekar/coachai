import { type CareerTrack, type ProjectIdea, type ResourceDef } from "@/data/careers";
import { PREREQUISITES, skillCompetency } from "@/data/skilllens/competencies";
import { resourcesForSkills } from "./resources";
import { familyForIndustry } from "@/data/skilllens/families";
import { pathwaysForRole } from "@/data/skilllens/pathways";
import type { PathwayEntry } from "@/data/skilllens/pathways";

export const RATING_LABELS = ["Not yet", "Beginner", "Working knowledge", "Confident"] as const;
export type Rating = 0 | 1 | 2 | 3;
export type Ratings = Record<string, number>;
export type Answers = Record<string, number>;

export type SkillResult = {
  id: string;
  name: string;
  weight: 1 | 2 | 3;
  rating: Rating;
  quiz: "correct" | "incorrect" | null;
  /** 0–1 combined level from self-rating and scenario answer. */
  level: number;
};

export type Gap = SkillResult & { priority: "High" | "Medium" | "Low" };
export type RoadmapStep = { title: string; focus: string[]; outcome: string };
export type ReadinessBand = "foundation" | "developing" | "ready";

export type SkillLensReport = {
  trackId: string;
  trackTitle: string;
  industryTitle: string;
  specializationTitle: string;
  readiness: number;
  band: ReadinessBand;
  bandLabel: string;
  explanation: string;
  quiz: { correct: number; total: number; review: { prompt: string; correct: boolean; explanation: string }[] };
  skills: SkillResult[];
  strengths: SkillResult[];
  gaps: Gap[];
  projects: ProjectIdea[];
  /** Section heading for the projects/development-activities panel. */
  projectsTitle?: string;
  /** Education & examination pathway guidance (family-level, verify official sources). */
  pathways?: PathwayEntry[];
  resources: ResourceDef[];
  roadmap: RoadmapStep[];
  narrative: { summary: string; nextStep: string; source: "ai" | "rules" };
  assessmentMode?: "guided" | "self-reported";
};

export const BANDS: Record<ReadinessBand, { label: string; text: string }> = {
  foundation: {
    label: "Building foundations",
    text: "Most core skills for this role are still ahead of you. Start with the fundamentals before larger projects.",
  },
  developing: {
    label: "Developing",
    text: "You have a base to build on. Closing the high-priority gaps below will make the biggest difference.",
  },
  ready: {
    label: "Nearly job-ready",
    text: "Your core skills are in place. Projects that prove them, and practice explaining your decisions, are the next step.",
  },
};

export const clampRating = (n: unknown): Rating => (typeof n === "number" && n >= 0 && n <= 3 ? (Math.round(n) as Rating) : 0);

export function bandFor(readiness: number): ReadinessBand {
  if (readiness >= 70) return "ready";
  if (readiness >= 40) return "developing";
  return "foundation";
}

/**
 * Deterministic SkillLens analysis. Self-rating sets the base level; a scenario answer for the same skill
 * moves it 40% towards 1 (correct) or 0 (incorrect). Readiness is the weight-averaged level.
 */
export function analyzeSkills(track: CareerTrack, ratings: Ratings, answers: Answers): SkillLensReport {
  const review: SkillLensReport["quiz"]["review"] = [];
  const quizBySkill = new Map<string, boolean>();
  for (const q of track.questions) {
    if (!(q.id in answers)) continue;
    const correct = answers[q.id] === q.answer;
    quizBySkill.set(q.skill, correct);
    review.push({ prompt: q.prompt, correct, explanation: q.explanation });
  }

  const skills: SkillResult[] = track.skills.map((s) => {
    const rating = clampRating(ratings[s.id]);
    const quizResult = quizBySkill.get(s.id);
    const base = rating / 3;
    const level = quizResult === undefined ? base : 0.6 * base + 0.4 * (quizResult ? 1 : 0);
    return {
      id: s.id,
      name: s.name,
      weight: s.weight,
      rating,
      quiz: quizResult === undefined ? null : quizResult ? "correct" : "incorrect",
      level: Math.round(level * 100) / 100,
    };
  });

  const totalWeight = skills.reduce((a, s) => a + s.weight, 0);
  const readiness = Math.round((skills.reduce((a, s) => a + s.level * s.weight, 0) / totalWeight) * 100);
  const band = bandFor(readiness);

  const strengths = skills.filter((s) => s.level >= 0.67).sort((a, b) => b.weight - a.weight || b.level - a.level);
  const gaps: Gap[] = skills
    .filter((s) => s.level < 0.5)
    .sort((a, b) => b.weight - a.weight || a.level - b.level)
    .map((s) => ({ ...s, priority: s.weight === 3 ? "High" : s.weight === 2 ? "Medium" : "Low" }));

  const focusIds = new Set((gaps.length ? gaps : skills.filter((s) => s.level < 0.67)).map((s) => s.id));

  const projects = track.projects
    .map((p, i) => ({ p, i, hits: p.skills.filter((id) => focusIds.has(id)).length }))
    .sort((a, b) => b.hits - a.hits || a.i - b.i)
    .map((x) => x.p);

  // Central resource catalogue: explicit per-skill links first (gap skills
  // prioritized), then competency-matched catalogue backfill.
  const orderedSkillDefs = [
    ...track.skills.filter((s) => focusIds.has(s.id)),
    ...track.skills.filter((s) => !focusIds.has(s.id)),
  ];
  const resources = resourcesForSkills(orderedSkillDefs, 6);

  const correct = review.filter((r) => r.correct).length;
  const explanation = `Based on your self-assessment of ${skills.length} skills${review.length > 0 ? ` and ${correct} of ${review.length} scenario questions answered correctly` : ""}, your weighted readiness for ${track.title} is ${readiness}%. ${BANDS[band].text}`;

  return {
    trackId: track.id,
    trackTitle: track.title,
    industryTitle: track.industryTitle,
    specializationTitle: track.specializationTitle,
    readiness,
    band,
    bandLabel: BANDS[band].label,
    explanation,
    quiz: { correct, total: review.length, review },
    skills,
    strengths,
    gaps,
    projects,
    resources,
    roadmap: buildRoadmap(track, gaps, strengths, projects, resources),
    projectsTitle: familyForIndustry(track.industryId).projectsTitle,
    pathways: pathwaysForRole(track.id, track.industryId),
    narrative: { summary: explanation, nextStep: firstStep(gaps, projects), source: "rules" },
    assessmentMode: review.length > 0 ? "guided" : "self-reported",
  };
}

function firstStep(gaps: Gap[], projects: ProjectIdea[]): string {
  if (gaps.length)
    return `Start with ${gaps[0].name}: work through one of the linked resources and practise it in a small exercise.`;
  return `Start the "${projects[0].title}" project to show your skills with evidence.`;
}

/**
 * Career-specific roadmap built from the actual profile: foundation gaps first
 * (ordered by weight), then remaining skill development with matched resources,
 * then applied projects scaled Beginner → Expert, then readiness evidence.
 * Step content differs per track because it embeds that track's real skill and
 * project names — never a fixed template.
 */
function buildRoadmap(
  track: CareerTrack,
  gaps: Gap[],
  strengths: SkillResult[],
  projects: ProjectIdea[],
  resources: ResourceDef[],
): RoadmapStep[] {
  const steps: RoadmapStep[] = [];
  const skillById = new Map(track.skills.map((s) => [s.id, s]));
  const compOf = (g: Gap) => {
    const def = skillById.get(g.id);
    return def ? skillCompetency(def)?.competency : undefined;
  };
  const comps = gaps.map(compOf);
  // Prerequisite-first ordering: a gap whose competency is a prerequisite of
  // another gap's competency is addressed earlier. Deterministic tie-breaks.
  const prereqScore = (i: number) =>
    comps.filter((c, j) => j !== i && c && comps[i] && (PREREQUISITES[comps[j]!] ?? []).includes(comps[i]!)).length;
  const orderedGaps = gaps
    .map((g, i) => ({ g, i }))
    .sort((a, b) => prereqScore(b.i) - prereqScore(a.i) || b.g.weight - a.g.weight || b.g.level - a.g.level || a.i - b.i)
    .map((x) => x.g);

  const high = orderedGaps.filter((g) => g.priority !== "Low").slice(0, 3);
  const rest = orderedGaps.filter((g) => !high.includes(g)).slice(0, 4);
  const resourceNames = resources.slice(0, 3).map((r) => r.title);

  if (high.length) {
    steps.push({
      title: `Foundation — close ${high[0].name.toLowerCase()} and core gaps`,
      focus: [...high.map((g) => g.name), ...(resourceNames.length ? [`Resources: ${resourceNames.join(", ")}`] : [])],
      outcome: `You can explain and apply ${high.map((g) => g.name).join(", ")} in small ${track.title.toLowerCase()} exercises.`,
    });
  } else {
    steps.push({
      title: `Foundation — strengthen ${strengths[0]?.name.toLowerCase() ?? "core"} skills`,
      focus: [...strengths.slice(0, 3).map((s) => s.name), ...(resourceNames.length ? [`Resources: ${resourceNames.join(", ")}`] : [])],
      outcome: "You can handle edge cases and explain trade-offs in your strongest " + track.title.toLowerCase() + " skills.",
    });
  }

  if (rest.length) {
    steps.push({
      title: `Skill development — ${rest[0].name} and remaining gaps`,
      focus: rest.map((g) => g.name),
      outcome: `You can demonstrate ${rest.map((g) => g.name).join(", ")} in guided practice for ${track.title.toLowerCase()}.`,
    });
  }

  const byLevel = (level: ProjectIdea["level"]) => projects.find((p) => p.level === level) ?? projects[0];
  const beginner = byLevel("Beginner");
  const intermediate = byLevel("Intermediate");
  const expert = byLevel("Expert");

  if (beginner) {
    steps.push({
      title: `Applied practice — ${beginner.title}`,
      focus: [beginner.title, ...(beginner.tools ? [beginner.tools] : []), ...beginner.skills.slice(0, 3)],
      outcome: beginner.outcome ?? `A completed beginner project for ${track.title.toLowerCase()}.`,
    });
  }
  if (intermediate) {
    steps.push({
      title: `Applied practice — ${intermediate.title}`,
      focus: [intermediate.title, ...(intermediate.tools ? [intermediate.tools] : []), ...intermediate.skills.slice(0, 3)],
      outcome: intermediate.outcome ?? `A completed intermediate project demonstrating ${rest[0]?.name ?? "core"} skills.`,
    });
  }
  if (expert) {
    steps.push({
      title: `Career readiness — ${expert.title}`,
      focus: [expert.title, ...(expert.tools ? [expert.tools] : []), "Portfolio write-up", "Explain decisions aloud"],
      outcome: `Expert-level evidence plus a written portfolio proving readiness for ${track.title.toLowerCase()}.`,
    });
  } else if (projects[0]) {
    steps.push({
      title: `Career readiness — portfolio evidence`,
      focus: [projects[0].title, "Portfolio write-up", "Explain decisions aloud"],
      outcome: `A portfolio documenting your ${track.title.toLowerCase()} work with written decisions.`,
    });
  }

  return steps;
}
