import { resources as resourceIndex, type ResourceDef, type SkillDef } from "@/data/careers";
import { competencyTags } from "@/data/skilllens/competencies";

/**
 * Central, reusable resource catalogue matching.
 *
 * Every catalogue resource is tagged with the normalized competency ids it
 * supports (see competencies.ts). `resourcesForSkills` first honours explicit
 * per-skill resource links, then backfills from the central catalogue by
 * competency overlap — so a career never shows an empty resource card just
 * because its profile lacks direct mappings, and new careers need no manual
 * resource lists.
 */

const RESOURCE_TAGS: Record<string, string[]> = {
  "mdn-learn": ["technical-engineering", "web-platform"],
  "mdn-http": ["technical-engineering", "web-platform"],
  "web-dev": ["technical-engineering", "design-creative", "web-platform"],
  "react-docs": ["technical-engineering", "web-platform"],
  "ts-handbook": ["technical-engineering", "data-analysis"],
  wai: ["design-creative", "technical-engineering"],
  "git-book": ["technical-engineering"],
  "testing-library": ["technical-engineering", "quality-assurance"],
  "python-tutorial": ["technical-engineering", "data-analysis", "ai-ml"],
  "node-learn": ["technical-engineering", "web-platform"],
  "postgres-tutorial": ["technical-engineering", "data-analysis"],
  owasp: ["technical-engineering", "security"],
  docker: ["technical-engineering", "devops"],
  pytest: ["technical-engineering", "quality-assurance", "data-analysis"],
  "ubuntu-cli": ["technical-engineering", "devops"],
  "excel-help": ["data-analysis", "business-operations"],
  "khan-stats": ["data-analysis", "domain-science"],
  "khan-linear-algebra": ["data-analysis", "domain-science", "ai-ml"],
  "power-bi": ["data-analysis", "business-operations"],
  pandas: ["data-analysis", "ai-ml"],
  "data-gov-in": ["data-analysis", "domain-public", "research-methods"],
  "kaggle-learn": ["data-analysis", "ai-ml"],
  sklearn: ["data-analysis", "ai-ml"],
  "google-mlcc": ["ai-ml", "data-analysis"],
  pytorch: ["ai-ml", "technical-engineering"],
  nptel: ["domain-science", "technical-engineering", "education-instruction"],
  nngroup: ["research-methods", "design-creative", "ux-research"],
  "figma-help": ["design-creative", "ux-design"],
  material: ["design-creative", "technical-engineering"],
  "laws-of-ux": ["design-creative", "ux-design", "research-methods"],
};

function explicitResources(skills: SkillDef[]): ResourceDef[] {
  const seen = new Set<string>();
  const out: ResourceDef[] = [];
  for (const s of skills) {
    for (const id of s.resources ?? []) {
      if (seen.has(id)) continue;
      const r = resourceIndex[id];
      if (r) {
        seen.add(id);
        out.push(r);
      }
    }
  }
  return out;
}

/**
 * Resolve learning resources for a set of skills.
 * Priority: explicit per-skill links first (deduped), then central-catalogue
 * matches by competency tags, capped at `limit`.
 */
export function resourcesForSkills(skills: SkillDef[], limit = 6): ResourceDef[] {
  const out = explicitResources(skills);
  const have = new Set(out.map((r) => r.id));
  if (out.length >= limit) return out.slice(0, limit);

  const wanted = new Set<string>();
  for (const s of skills) for (const t of competencyTags(s)) wanted.add(t);
  if (wanted.size === 0) return out;

  for (const id of Object.keys(resourceIndex)) {
    if (out.length >= limit) break;
    if (have.has(id)) continue;
    const tags = RESOURCE_TAGS[id] ?? [];
    if (tags.some((t) => wanted.has(t))) {
      have.add(id);
      out.push(resourceIndex[id]);
    }
  }
  return out.slice(0, limit);
}
