import { z } from "zod";
import { getTrack } from "@/data/careers";
import { getAiConfig } from "@/lib/ai/provider";
import { narrate } from "@/lib/skilllens/narrative";
import { analyzeSkills, bandFor, BANDS, clampRating, type Gap, type SkillLensReport, type SkillResult } from "@/lib/skilllens/score";
import { createAdminClient } from "@/lib/supabase/admin";
import { resourcesForSkills } from "@/lib/skilllens/resources";
import { guessFamilyFromTitle } from "@/data/skilllens/families";
import { pathwaysForFamily } from "@/data/skilllens/pathways";

const MAX_BODY_BYTES = 16_000;

const bodySchema = z.object({
  currentRole: z.string().trim().min(2).max(100),
  trackId: z.string().min(1).max(100),
  ratings: z.record(z.string().max(60), z.number().int().min(0).max(3)),
  answers: z.record(z.string().max(60), z.number().int().min(0).max(9)),
  mode: z.enum(["guided", "self-reported"]).optional(),
  isCustom: z.boolean().optional(),
  skills: z.array(z.string().max(60)).max(30).optional(),
});

const error = (status: number, message: string) => Response.json({ error: message }, { status });

async function persist(report: SkillLensReport) {
  const supabase = createAdminClient();
  if (!supabase) return;
  const { error: dbError } = await supabase.from("skilllens_reports").insert({
    track_id: report.trackId,
    readiness: report.readiness,
    band: report.band,
    skill_levels: Object.fromEntries(report.skills.map((s) => [s.id, s.level])),
    narrative_source: report.narrative.source,
  });
  if (dbError) console.error("SkillLens report not stored:", dbError.message);
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return error(413, "Request is too large.");

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return error(400, "Request body must be valid JSON.");
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return error(400, "Some assessment answers are missing or invalid.");

  const track = getTrack(parsed.data.trackId);
  const isCustom = parsed.data.isCustom;

  if (!track && !isCustom) return error(404, "That career track is not available.");

  // Custom careers: limited self-assessment built from the user's entered skills.
  // No verified taxonomy profile is used; AI may improve the narrative only.
  if (isCustom) {
    const entered = [...new Set((parsed.data.skills ?? []).map((s) => s.trim()).filter(Boolean))].slice(0, 8);
    const customSkills: SkillResult[] =
      entered.length > 0
        ? entered.map((name, i) => ({
            id: `custom-${i}`,
            name,
            weight: 2 as const,
            rating: 2 as const,
            level: 2 / 3,
            quiz: null,
          }))
        : [
            { id: "communication", name: "Communication", weight: 3, rating: 2, level: 0.67, quiz: null },
            { id: "problem-solving", name: "Problem Solving", weight: 3, rating: 2, level: 0.67, quiz: null },
            { id: "teamwork", name: "Teamwork", weight: 2, rating: 2, level: 0.67, quiz: null },
            { id: "technical", name: "Technical Skills", weight: 3, rating: clampRating(parsed.data.ratings["technical"] || 0), level: clampRating(parsed.data.ratings["technical"] || 0) / 3, quiz: null },
          ];

    const totalWeight = customSkills.reduce((a, s) => a + s.weight, 0);
    const readiness = Math.round((customSkills.reduce((a, s) => a + s.level * s.weight, 0) / totalWeight) * 100);
    const band = bandFor(readiness);
    const skillNames = customSkills.map((s) => s.name);

    const report: SkillLensReport = {
      trackId: "custom",
      trackTitle: parsed.data.trackId,
      industryTitle: "",
      specializationTitle: "",
      readiness,
      band,
      bandLabel: BANDS[band].label,
      explanation: `Limited self-assessment for "${parsed.data.trackId}" based on your entered skills (${skillNames.join(", ")}). Readiness is ${readiness}%. This is not a verified career profile — recommendations are general guidance, not professional requirements.`,
      quiz: { correct: 0, total: 0, review: [] },
      skills: customSkills,
      strengths: customSkills.filter((s) => s.level >= 0.67),
      gaps: customSkills.filter((s) => s.level < 0.5).map((s): Gap => ({ ...s, priority: s.weight === 3 ? "High" : s.weight === 2 ? "Medium" : "Low" })),
      projects: guessFamilyFromTitle(parsed.data.trackId).activities.length
        ? guessFamilyFromTitle(parsed.data.trackId).activities.map((a) => ({
            title: a.title,
            description: a.description,
            skills: customSkills.slice(0, 2).map((s) => s.id),
            level: a.level,
          }))
        : [
            { title: `Skill-building exercises for ${parsed.data.trackId}`, description: "Practise the skills you listed through focused drills and small real tasks.", skills: customSkills.slice(0, 2).map((s) => s.id), level: "Beginner" as const },
            { title: `Real-world experience in ${parsed.data.trackId}`, description: "Seek mentorship, volunteering or entry-level exposure in your target field.", skills: customSkills.slice(0, 2).map((s) => s.id), level: "Intermediate" as const },
            { title: `Demonstrate readiness`, description: guessFamilyFromTitle(parsed.data.trackId).evidence, skills: customSkills.slice(0, 2).map((s) => s.id), level: "Expert" as const },
          ],
      projectsTitle: guessFamilyFromTitle(parsed.data.trackId).projectsTitle,
      pathways: pathwaysForFamily(guessFamilyFromTitle(parsed.data.trackId).id),
      resources: resourcesForSkills(
        customSkills.map((s) => ({ id: s.id, name: s.name, weight: 2 as const, aliases: [], resources: [] })),
        4,
      ),
      roadmap: [
        { title: `Research ${parsed.data.trackId} requirements`, focus: skillNames.slice(0, 3), outcome: "A clear, self-verified picture of what the role typically requires." },
        { title: "Develop your listed skills further", focus: skillNames.slice(0, 3), outcome: "Deeper, demonstrable competence in your self-reported strengths." },
        { title: "Build evidence of readiness", focus: [`Portfolio project for ${parsed.data.trackId}`], outcome: "A documented project showing your skills applied to the target field." },
      ],
      narrative: { summary: `Limited self-assessment for ${parsed.data.trackId} based on entered skills. Curated resources for this role are not yet available.`, nextStep: `Research ${parsed.data.trackId} and build a portfolio project around your listed skills.`, source: "rules" },
      assessmentMode: "self-reported",
    };

    let config = null;
    try {
      config = getAiConfig();
    } catch {
      config = null;
    }
    const narrative = await narrate(report, parsed.data.currentRole, config);
    if (narrative) report.narrative = narrative;

    try {
      await persist(report);
    } catch (e) {
      console.error("SkillLens report not stored:", e instanceof Error ? e.message : e);
    }

    return Response.json({ report, aiConfigured: Boolean(config) });
  }

  if (!track) return error(404, "That career track is not available.");

  const report = analyzeSkills(track, parsed.data.ratings, parsed.data.answers);
  let config = null;
  try {
    config = getAiConfig();
  } catch {
    config = null;
  }
  const narrative = await narrate(report, parsed.data.currentRole, config);
  if (narrative) report.narrative = narrative;

  try {
    await persist(report);
  } catch (e) {
    console.error("SkillLens report not stored:", e instanceof Error ? e.message : e);
  }

  return Response.json({ report, aiConfigured: Boolean(config) });
}
