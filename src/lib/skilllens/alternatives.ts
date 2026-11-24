import { z } from "zod";
import { careerTaxonomy, getTrack, roleContexts, type CareerTrack, type ProjectIdea } from "@/data/careers";
import { competencyOverlap, competencyTags, isDomainGap, skillDomains, transferableSkillNames } from "@/data/skilllens/competencies";
import { buildRoadmap, roadmapToStrings } from "./roadmap";
import { generateJson, type AiConfig } from "@/lib/ai/provider";

/**
 * "Explore other career possibilities": suggests neighbouring roles across the whole taxonomy.
 * Candidate ranking is deterministic (taxonomy proximity + transferable skill overlap);
 * AI only re-ranks and explains when configured.
 */

export type CareerAlternative = {
  id: string;
  title: string;
  industryTitle: string;
  specializationTitle: string;
  subTitle?: string;
  reason: string;
  /** Names of assessed skills that transfer to this role. */
  sharedSkills?: string[];
  /** Competencies the candidate needs that the learner has not demonstrated. */
  missingSkills?: string[];
  /** Suggested learning order for the missing competencies. */
  learnPath?: string[];
  /** Beginner/Intermediate/Expert starter projects from the candidate's profile. */
  projects?: Pick<ProjectIdea, "title" | "level">[];
  /** How this alternative differs from the assessed career. */
  differsFrom?: string;
};

export type AlternativesResult = {
  alternatives: CareerAlternative[];
  source: "ai" | "rules";
  aiConfigured: boolean;
};

type Candidate = Omit<CareerAlternative, "reason"> & { score: number };

const contextByRole = new Map(roleContexts.map((c) => [c.role.id, c]));

function sharedSkillNames(track: CareerTrack, roleId: string): { names: string[]; overlap: number } {
  const t = getTrack(roleId);
  if (!t) return { names: [], overlap: 0 };
  return {
    names: transferableSkillNames(track.skills, t.skills),
    overlap: competencyOverlap(track.skills, t.skills),
  };
}

/**
 * Roles within the user's selected industry, ranked by: same specialization >
 * related specializations > transferable competency overlap. Cross-industry
 * suggestions are intentionally excluded from this feature.
 */
export function alternativeCandidates(track: CareerTrack, limit = 40): Candidate[] {
  const ctx = contextByRole.get(track.id);
  if (!ctx) return [];
  const { industry, spec } = ctx;
  const seen = new Set<string>([track.id]);
  const out: Candidate[] = [];

  const push = (role: { id: string; title: string }, c: { industry: (typeof careerTaxonomy)[number]; spec: (typeof spec); sub?: { title: string } }) => {
    if (seen.has(role.id)) return;
    seen.add(role.id);
    const { names: shared, overlap } = sharedSkillNames(track, role.id);
    const sameSpec = c.spec.id === spec.id;
    const score = overlap * 100 + (sameSpec ? 50 : 0);
    out.push({
      id: role.id,
      title: role.title,
      industryTitle: c.industry.title,
      specializationTitle: c.spec.title,
      subTitle: c.sub?.title,
      sharedSkills: shared.slice(0, 6),
      score,
    });
  };

  for (const s of industry.specializations) {
    for (const r of s.roles) push(r, { industry, spec: s });
    for (const subSpec of s.subs ?? []) {
      for (const r of subSpec.roles) push(r, { industry, spec: s, sub: subSpec });
    }
  }

  return out.sort((a, b) => b.score - a.score).slice(0, limit);
}

function fallbackReason(c: Candidate): string {
  const shared = c.sharedSkills?.length ? ` Skills that transfer: ${c.sharedSkills.slice(0, 3).join(", ")}.` : "";
  if (c.subTitle) return `A ${c.subTitle.toLowerCase()} role in ${c.specializationTitle.toLowerCase()} (${c.industryTitle.toLowerCase()}).${shared}`;
  return `A related role in ${c.specializationTitle.toLowerCase()} (${c.industryTitle.toLowerCase()}).${shared}`;
}

/** Deterministic structured fields for a candidate, built from its real profile data. */
function enrichFields(c: Candidate, track: CareerTrack): Omit<CareerAlternative, "reason"> {
  const t = getTrack(c.id);
  const myTags = new Set(track.skills.flatMap((s) => competencyTags(s)));
  const myDomains = skillDomains(track.skills);
  // A skill is a gap when no competency overlaps, or when it is explicitly
  // domain-specific and the learner's profile lacks that domain context.
  const isGap = (s: (typeof track.skills)[number]) =>
    s.weight >= 2 && (!competencyTags(s).some((tag) => myTags.has(tag)) || isDomainGap(s, myDomains));
  const missing = t ? t.skills.filter(isGap).map((s) => s.name) : [];
  const levels = ["Beginner", "Intermediate", "Expert"] as const;
  const projects = t
    ? levels.map((lv) => t.projects.find((p) => p.level === lv)).filter((p): p is ProjectIdea => Boolean(p)).map(({ title, level }) => ({ title, level }))
    : [];
  const projectTitles = {
    Beginner: projects.find((p) => p.level === "Beginner")?.title,
    Intermediate: projects.find((p) => p.level === "Intermediate")?.title,
    Expert: projects.find((p) => p.level === "Expert")?.title,
  };
  const differsFrom =
    c.industryTitle === track.industryTitle
      ? `Same industry, but the day-to-day work centres on ${c.specializationTitle.toLowerCase()} rather than ${track.specializationTitle.toLowerCase()}.`
      : `Moves from ${track.industryTitle.toLowerCase()} into ${c.industryTitle.toLowerCase()}, centred on ${c.specializationTitle.toLowerCase()}.`;
  const roadmap = t ? roadmapToStrings(buildRoadmap(track.skills, t.skills, isGap, projectTitles)) : [];
  const learnPath = roadmap.length
    ? roadmap
    : ["Your assessed skills already cover this role's core competencies — focus on portfolio evidence."];
  return {
    id: c.id,
    title: c.title,
    industryTitle: c.industryTitle,
    specializationTitle: c.specializationTitle,
    subTitle: c.subTitle,
    sharedSkills: c.sharedSkills,
    missingSkills: missing.slice(0, 4),
    learnPath,
    projects,
    differsFrom,
  };
}

const SYSTEM = [
  "You are SkillLens, a careful career coach for students in India.",
  "Suggest alternative career roles strictly from the candidate list provided, across any industry.",
  "Match on transferable skills, strengths and gaps — never on popularity.",
  "Use only the facts provided. Do not invent salaries, statistics, companies or links.",
  'Respond with JSON only: {"alternatives": [{"id": string, "reason": string}]}.',
  "Give 3 to 5 alternatives. Each reason is 1-2 sentences covering: why it fits this learner, which skills transfer, what they still need to learn, and a realistic first step.",
].join(" ");

const aiSchema = z.object({
  alternatives: z
    .array(z.object({ id: z.string().max(100), reason: z.string().trim().min(10).max(600) }))
    .max(8),
});

export type AssessmentFacts = {
  currentRole?: string;
  readiness?: number;
  bandLabel?: string;
  strengths?: string[];
  gaps?: string[];
};

export function buildAlternativesPrompt(track: CareerTrack, facts: AssessmentFacts, candidates: Candidate[]): string {
  const payload = {
    assessedRole: track.title,
    industry: track.industryTitle,
    specialization: track.specializationTitle,
    currentRole: facts.currentRole?.slice(0, 100),
    readinessPercent: facts.readiness,
    band: facts.bandLabel,
    strengths: facts.strengths?.slice(0, 6),
    gaps: facts.gaps?.slice(0, 6),
    candidates: candidates.map(
      (c) =>
        `${c.id} — ${c.title} (${c.industryTitle} / ${c.specializationTitle}${c.subTitle ? ` / ${c.subTitle}` : ""})` +
        (c.sharedSkills?.length ? ` [transfers: ${c.sharedSkills.join(", ")}]` : ""),
    ),
  };
  return `Pick the most plausible alternative careers for this learner from the candidate list.\n${JSON.stringify(payload)}`;
}

/** Deterministic alternatives used when AI is unavailable or returns unusable output. */
export function rulesAlternatives(track: CareerTrack, limit = 5): AlternativesResult {
  const items = alternativeCandidates(track, limit * 3)
    .slice(0, limit)
    .map((c) => ({ ...enrichFields(c, track), reason: fallbackReason(c) }));
  return { alternatives: items, source: "rules", aiConfigured: false };
}

export async function suggestAlternatives(
  track: CareerTrack,
  facts: AssessmentFacts,
  config: AiConfig | null,
  fetchImpl?: typeof fetch,
): Promise<AlternativesResult> {
  const candidates = alternativeCandidates(track);
  if (!candidates.length) return { alternatives: [], source: "rules", aiConfigured: Boolean(config) };

  if (config) {
    const raw = await generateJson(config, {
      system: SYSTEM,
      prompt: buildAlternativesPrompt(track, facts, candidates),
      fetchImpl,
    });
    if (raw) {
      try {
        const parsed = aiSchema.safeParse(JSON.parse(raw));
        if (parsed.success) {
          const byId = new Map(candidates.map((c) => [c.id, c]));
          const seen = new Set<string>();
          const items: CareerAlternative[] = [];
          for (const a of parsed.data.alternatives) {
            const c = byId.get(a.id);
            if (!c || seen.has(a.id)) continue;
            seen.add(a.id);
            items.push({ ...enrichFields(c, track), reason: a.reason });
            if (items.length === 5) break;
          }
          if (items.length) return { alternatives: items, source: "ai", aiConfigured: true };
        }
      } catch {
        // fall through to deterministic suggestions
      }
    }
  }

  const fallback = rulesAlternatives(track);
  return { ...fallback, aiConfigured: Boolean(config) };
}
