import { z } from "zod";
import { generateJson, type AiConfig } from "@/lib/ai/provider";
import type { SkillLensReport } from "./score";

const narrativeSchema = z.object({
  summary: z.string().trim().min(20).max(1200),
  nextStep: z.string().trim().min(10).max(400),
});

const SYSTEM = [
  "You are SkillLens, a careful career coach for students in India.",
  "Write in plain, encouraging British English. Use only the facts provided in the assessment.",
  "Do not invent salaries, statistics, job guarantees, company names, courses or links.",
  'Respond with JSON only: {"summary": string (2-4 sentences), "nextStep": string (1 sentence)}.',
].join(" ");

export function buildPrompt(report: SkillLensReport, currentRole: string): string {
  const facts = {
    currentRole: currentRole.slice(0, 100),
    targetRole: report.trackTitle,
    readinessPercent: report.readiness,
    band: report.bandLabel,
    scenarioQuestions: `${report.quiz.correct} of ${report.quiz.total} correct`,
    strengths: report.strengths.map((s) => s.name),
    gaps: report.gaps.map((g) => `${g.name} (${g.priority} priority)`),
    firstProject: report.projects[0]?.title,
  };
  return `Explain this self-assessment result to the learner and suggest one concrete next step.\n${JSON.stringify(facts)}`;
}

/** AI-written explanation of a deterministic report, or null when AI is unavailable or returns invalid output. */
export async function narrate(
  report: SkillLensReport,
  currentRole: string,
  config: AiConfig | null,
  fetchImpl?: typeof fetch,
): Promise<SkillLensReport["narrative"] | null> {
  if (!config) return null;
  const raw = await generateJson(config, { system: SYSTEM, prompt: buildPrompt(report, currentRole), fetchImpl });
  if (!raw) return null;
  try {
    const parsed = narrativeSchema.safeParse(JSON.parse(raw));
    return parsed.success ? { ...parsed.data, source: "ai" } : null;
  } catch {
    return null;
  }
}
