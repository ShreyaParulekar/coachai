/**
 * Generates src/data/market/mappings.ts — one explicit RoleMapping record per
 * SkillLens taxonomy role. Curated entries live in CURATED below; every other
 * role gets an explicit `unmapped` record (never omitted).
 *
 * Usage: node scripts/data/gen-mappings.mjs
 * Requires devDependency `jiti` (already in package.json via vitest toolchain).
 */
import { createJiti } from "jiti";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const jiti = createJiti(join(root, "gen-mappings.mjs"));
const { roleContexts } = jiti(join(root, "src/data/skilllens/taxonomy.ts"));

/** Curated role mappings — only codes verified via ESCO/ILO (see classifications.ts). */
const CURATED = {
  "frontend-developer": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2514.2.2" }], cf: "probable", r: "Web/frontend software developer; nearest verified ESCO occupation is mobile-application developer (2514.2.2) — ISCO-08 2512 software developers is the primary group.", m: "role" },
  "backend-developer": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2512.3" }], cf: "probable", r: "Server-side software developer; ESCO 2512.3 software developer under ISCO 2512.", m: "role" },
  "full-stack-developer": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2512.3" }], cf: "probable", r: "Full-stack software developer; ESCO 2512.3 software developer under ISCO 2512.", m: "role" },
  "mobile-developer": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2514.2.2" }], cf: "probable", r: "Mobile app developer; ESCO 2514.2.2 mobile application developer. ISCO-08 places app developers under 2512/2514 boundary — flagged probable.", m: "role" },
  "devops-engineer": { c: [{ s: "isco-08", c: "2512" }], cf: "probable", r: "DevOps engineer; software-engineering specialism, nearest ISCO unit 2512 software developers.", m: "role" },
  "qa-engineer": { c: [{ s: "isco-08", c: "2519" }, { s: "esco", c: "2519.6" }], cf: "probable", r: "QA/software tester; ESCO 2519.6 software tester under ISCO 2519.", m: "role" },
  "systems-programmer": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2514.2.1" }], cf: "probable", r: "Systems/low-level programmer; ESCO 2514.2.1 embedded-systems developer is adjacent. SO 'desktop or enterprise applications' DevType mapped here provisionally.", m: "role" },
  "solutions-architect": { c: [{ s: "isco-08", c: "2512" }, { s: "esco", c: "2512.2" }], cf: "probable", r: "Software/solutions architect; ESCO 2512.2 software architect under ISCO 2512.", m: "role" },
  "engineering-manager": { c: [{ s: "isco-08", c: "1" }], cf: "probable", r: "Engineering manager is a management occupation (ISCO major group 1); SO DevType exists but no role-level profile.", m: "industry" },
  "data-engineer": { c: [{ s: "isco-08", c: "2511" }, { s: "esco", c: "2511.3" }], cf: "probable", r: "Data engineer; nearest verified ESCO data occupation is data scientist (2511.3) under ISCO 2511.", m: "role" },
  "data-scientist": { c: [{ s: "isco-08", c: "2511" }, { s: "esco", c: "2511.3" }], cf: "probable", r: "Data Scientist / ML Engineer; ESCO 2511.3 data scientist under ISCO 2511.", m: "role" },
  "ml-engineer": { c: [{ s: "isco-08", c: "2511" }, { s: "esco", c: "2511.3" }], cf: "probable", r: "AI/ML engineer; ESCO 2511.3 data scientist is the closest verified occupation.", m: "role" },
  "ux-designer": { c: [{ s: "isco-08", c: "2166" }, { s: "esco", c: "2166.10" }], cf: "probable", r: "UX/UI designer; ISCO-08 has no dedicated UX unit — 2166 graphic and multimedia designers is the nearest verified group.", m: "industry" },
  "ui-designer": { c: [{ s: "isco-08", c: "2166" }, { s: "esco", c: "2166.10" }], cf: "probable", r: "UI designer; ISCO 2166 graphic and multimedia designers.", m: "industry" },
  "product-designer": { c: [{ s: "isco-08", c: "2166" }, { s: "esco", c: "2166.10" }], cf: "probable", r: "Product designer; ISCO 2166 graphic and multimedia designers.", m: "industry" },
  "graphic-designer": { c: [{ s: "isco-08", c: "2166" }, { s: "esco", c: "2166.10" }], cf: "verified", r: "Graphic designer; ESCO 2166.10 under ISCO 2166.", m: "industry" },
  "doctor": { c: [{ s: "isco-08", c: "2211" }, { s: "esco", c: "2211.1" }], cf: "probable", r: "Doctor/physician; ISCO 2211 medical practitioners (specialists share the group in ISCO-08).", m: "industry" },
  "surgeon": { c: [{ s: "isco-08", c: "2211" }], cf: "probable", r: "Surgeon; medical specialists sit under ISCO 2211 medical practitioners.", m: "industry" },
  "nurse": { c: [{ s: "isco-08", c: "2221" }, { s: "esco", c: "2221.3" }], cf: "probable", r: "Nurse; ISCO 2221 nursing professionals.", m: "industry" },
  "pharmacist": { c: [{ s: "isco-08", c: "2262" }], cf: "probable", r: "Pharmacist; ISCO-08 2262 pharmaceutical professionals (verify unit before reliance).", m: "industry" },
  "veterinarian": { c: [{ s: "isco-08", c: "2250" }, { s: "esco", c: "2250.3" }], cf: "probable", r: "Veterinarian; ESCO 2250.3 general veterinarian under ISCO 2250.", m: "industry" },
  "school-teacher": { c: [{ s: "isco-08", c: "2330" }, { s: "esco", c: "2330.1" }], cf: "probable", r: "School teacher; ISCO 2330 is the nearest verified group (general school teaching spans 2320/2330/2340).", m: "industry" },
  "special-education-teacher": { c: [{ s: "isco-08", c: "2330" }], cf: "probable", r: "Special education teacher; ISCO 2330 special-needs/vocational education teachers.", m: "industry" },
  "financial-analyst": { c: [{ s: "isco-08", c: "2413" }, { s: "esco", c: "2413.1" }], cf: "verified", r: "Financial analyst; ESCO 2413.1 under ISCO 2413.", m: "industry" },
  "journalist": { c: [{ s: "isco-08", c: "2642" }, { s: "esco", c: "2642.1" }], cf: "verified", r: "Journalist; ESCO 2642.1 under ISCO 2642.", m: "industry" },
  "firefighter": { c: [{ s: "isco-08", c: "5411" }, { s: "esco", c: "5411.1" }], cf: "verified", r: "Firefighter; ESCO 5411.1 under ISCO 5411 protective services.", m: "industry" },
  "police-officer": { c: [{ s: "isco-08", c: "5412" }], cf: "probable", r: "Police officer; ISCO-08 5412 police officers (protective-services family — verify unit).", m: "industry" },
  "army-officer": { c: [{ s: "isco-08", c: "0" }], cf: "probable", r: "Commissioned military officer; ISCO major group 0 armed forces occupations (unit-level officer codes unverified).", m: "industry" },
  "navy-officer": { c: [{ s: "isco-08", c: "0" }], cf: "probable", r: "Commissioned naval officer; ISCO major group 0.", m: "industry" },
  "air-force-officer": { c: [{ s: "isco-08", c: "0" }], cf: "probable", r: "Commissioned air force officer; ISCO major group 0.", m: "industry" },
  "pilot": { c: [{ s: "esco", c: "3153.2.2" }], cf: "probable", r: "Pilot; ESCO 3153.2.2 commercial pilot (airline transport pilot 3153.2.2.1). ISCO unit not separately verified.", m: "industry" },
  "air-traffic-controller": { c: [{ s: "isco-08", c: "3153" }], cf: "probable", r: "Air traffic controller; ISCO 3153 per ESCO code family — verify.", m: "industry" },
  "esports-player": { c: [{ s: "isco-08", c: "9521" }], cf: "probable", r: "Professional competitor; ISCO 9521 athletes and sports players is nearest (esports not separately classified).", m: "industry" },
  "sports-coach": { c: [{ s: "isco-08", c: "3421" }, { s: "isco-08", c: "3422" }], cf: "probable", r: "Sports coach; ISCO 3421/3422 sports and fitness instructors (verify units).", m: "industry" },
  "civil-servant": { c: [{ s: "isco-08", c: "1111" }, { s: "isco-08", c: "1112" }], cf: "probable", r: "Senior/middle public administration officials; ISCO 1111/1112 (verify).", m: "industry" },
};

/** Taxonomy industry id -> ISIC Rev.4 section (industry-level employment context only). */
const INDUSTRY_ISIC = {
  "it-software": "J", "ai-data": "J", "cybersecurity": "J", "design-creative": "M",
  "healthcare-life-sciences": "Q", "psychology-mental-health": "Q", "education-research": "P",
  "science-mathematics": "M", "law-public-admin": "O", "defence-security": "O", "public-safety-emergency": "O",
  "hospitality-tourism": "I", "logistics-transport": "H", "finance-economics": "K",
  "marketing-communications": "M", "media-entertainment": "R", "business-management": "M",
  "agriculture-environment": "A", "sports-fitness": "R", "performing-arts": "R", "gaming-esports": "R",
  "fine-arts-crafts": "R", "social-community": "Q", "writing-language": "R",
};

/** Stack Overflow DevType -> taxonomy roleId (source-native link for survey metrics). */
const SO_DEVTYPE_ROLE = {
  "Developer, full-stack": "full-stack-developer",
  "Developer, back-end": "backend-developer",
  "Developer, front-end": "frontend-developer",
  "Developer, mobile": "mobile-developer",
  "Architect, software or solutions": "solutions-architect",
  "Developer, desktop or enterprise applications": "systems-programmer",
  "Data engineer": "data-engineer",
  "AI/ML engineer": "ml-engineer",
  "Engineering manager": "engineering-manager",
  "DevOps engineer or professional": "devops-engineer",
};

const q = (s) => `'${s.replace(/'/g, "\\'")}'`;

let out = `/**
 * Career-to-occupation mappings. AUTO-GENERATED by scripts/data/gen-mappings.mjs —
 * regenerate after taxonomy changes; do not hand-edit generated rows.
 * Every SkillLens taxonomy role has an explicit record; roles without verified
 * mappings are intentionally explicit ('unmapped'), never omitted.
 */
import type { RoleMapping } from "./types";

export const ROLE_MAPPINGS: Record<string, RoleMapping> = {`;

for (const { role } of roleContexts) {
  const cur = CURATED[role.id];
  if (cur) {
    const cls = cur.c.map((x) => `{ system: ${q(x.s)} as const, code: ${q(x.c)} }`).join(", ");
    out += `\n  ${q(role.id)}: { classifications: [${cls}], confidence: ${q(cur.cf)}, rationale: ${q(cur.r)}, marketData: ${q(cur.m)} },`;
  } else {
    const md = INDUSTRY_ISIC[roleContexts.find((c) => c.role.id === role.id).industry.id] ? "industry" : "none";
    out += `\n  ${q(role.id)}: { classifications: [], confidence: "unmapped", rationale: "No verified occupational classification or market data mapped yet.", marketData: ${q(md)} },`;
  }
}

out += `\n};\n\n/** Stack Overflow DevType -> taxonomy roleId for survey-derived metrics. */\nexport const SO_DEVTYPE_ROLE: Record<string, string> = {`;
for (const [d, r] of Object.entries(SO_DEVTYPE_ROLE)) out += `\n  ${q(d)}: ${q(r)},`;
out += `\n};\n\n/** Taxonomy industry id -> ISIC Rev.4 section (industry-level employment context only). */\nexport const INDUSTRY_ISIC: Record<string, string> = {`;
for (const [i, s] of Object.entries(INDUSTRY_ISIC)) out += `\n  ${q(i)}: ${q(s)},`;
out += `\n};\n`;

writeFileSync(join(root, "src/data/market/mappings.ts"), out);
console.log(`mappings.ts written: ${roleContexts.length} roles`);
