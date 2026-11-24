import type { AssessmentProfile, ProjectIdea, ScenarioQuestion, SkillDef } from "../types";

export const s = (id: string, name: string, weight: 1 | 2 | 3, aliases: string[] = [], resources: string[] = [], why?: string): SkillDef => ({
  id, name, weight, aliases, resources, why,
});
export const q = (id: string, skill: string, prompt: string, options: string[], answer: number, explanation: string): ScenarioQuestion => ({
  id, skill, prompt, options, answer, explanation,
});
export const p = (title: string, level: ProjectIdea["level"], skills: string[], description: string): ProjectIdea => ({
  title, level, skills, description,
});
export const prof = (skills: SkillDef[], questions: ScenarioQuestion[], projects: ProjectIdea[]): AssessmentProfile => ({
  skills, questions, projects,
});
