/**
 * Shared SkillLens types. Kept separate from careers.ts so the taxonomy and assessment
 * profiles can be composed without circular imports.
 */

export type ResourceDef = { id: string; title: string; provider: string; url: string };

export type SkillDef = {
  id: string;
  name: string;
  /** 3 = core requirement, 2 = important, 1 = useful. */
  weight: 1 | 2 | 3;
  aliases: string[];
  resources: string[];
  /** Short explanation of why this skill matters for the career, shown in the report. */
  why?: string;
};

export type ScenarioQuestion = {
  id: string;
  skill: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type ProjectLevel = "Beginner" | "Intermediate" | "Expert";

export type ProjectIdea = {
  title: string;
  level: ProjectLevel;
  /** Skill ids from the same track that the project practises. */
  skills: string[];
  /** What the learner builds, which skills it practises, what it needs and the expected outcome. */
  description: string;
  /** Optional: tools, software or knowledge needed. */
  tools?: string;
  /** Optional: what a finished result looks like. */
  outcome?: string;
};

export type CareerTrack = {
  id: string;
  title: string;
  aliases: string[];
  summary: string;
  industryId: string;
  industryTitle: string;
  specializationId: string;
  specializationTitle: string;
  skills: SkillDef[];
  questions: ScenarioQuestion[];
  projects: ProjectIdea[];
  /** Report section heading for projects/development activities. */
  projectsTitle?: string;
};

/* ------------------------------------------------------------------ */
/* Career taxonomy: industry -> specialization -> (sub) -> role        */
/* ------------------------------------------------------------------ */

export type TaxonomyRole = {
  id: string;
  title: string;
  aliases?: string[];
  summary: string;
  /** Optional subset/reorder of the specialization's skill ids. */
  skillIds?: string[];
  /** Optional extra skills appended to the specialization profile. */
  extraSkills?: SkillDef[];
  /** Optional assessment profile override (defaults to sub -> spec resolution). */
  profile?: string;
};

export type TaxonomySub = { id: string; title: string; roles: TaxonomyRole[] };

export type TaxonomySpec = {
  id: string;
  title: string;
  summary: string;
  roles: TaxonomyRole[];
  subs?: TaxonomySub[];
};

export type TaxonomyIndustry = {
  id: string;
  title: string;
  specializations: TaxonomySpec[];
};

/* ------------------------------------------------------------------ */
/* Assessment profile: the skills, questions and projects a           */
/* specialization assesses. Keyed by specialization id.               */
/* ------------------------------------------------------------------ */

export type AssessmentProfile = {
  skills: SkillDef[];
  questions: ScenarioQuestion[];
  projects: ProjectIdea[];
};
