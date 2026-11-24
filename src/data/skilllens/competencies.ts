import type { SkillDef } from "./types";

/**
 * Structured competency taxonomy.
 *
 * - COMPETENCIES: stable normalized ids with canonical names, domain metadata,
 *   aliases and related-but-non-equivalent competencies.
 * - SKILL_COMPETENCIES: explicit skill-id -> {competency, domain} mappings for
 *   known/ambiguous skills. This is the authoritative path.
 * - FALLBACK_RULES: conservative regex matcher used ONLY for skills absent from
 *   SKILL_COMPETENCIES. It never asserts equivalence across domains.
 * - PREREQUISITES: competency-level dependencies used by the roadmap builder.
 */

export type CompetencyDef = {
  id: string;
  name: string;
  /** Industry/domain context this competency belongs to, or "generic". */
  domain: string;
  aliases: string[];
  /** Related competencies that must NOT be treated as equivalent. */
  related?: string[];
};

export const COMPETENCIES: Record<string, CompetencyDef> = {
  "research-methods": { id: "research-methods", name: "Research methods", domain: "generic", aliases: ["user research", "market research", "research methods", "literature review", "survey design", "interviews", "usability testing", "ethnography"], related: ["data-analysis", "analytical-thinking"] },
  communication: { id: "communication", name: "Communication", domain: "generic", aliases: ["communication", "stakeholder communication", "client communication", "writing", "presentation", "reporting", "documentation", "facilitation", "negotiation", "briefing", "storytelling", "exposition"], related: ["leadership-collaboration"] },
  "data-analysis": { id: "data-analysis", name: "Data analysis", domain: "generic", aliases: ["data analysis", "analytics", "statistics", "sql", "excel", "spreadsheets", "dashboards", "metrics", "kpi", "forecasting", "modelling", "power bi", "tableau", "reporting"], related: ["analytical-thinking", "research-methods"] },
  "analytical-thinking": { id: "analytical-thinking", name: "Analytical thinking", domain: "generic", aliases: ["problem solving", "analytical thinking", "critical thinking", "root cause", "diagnosis", "troubleshooting", "evaluation", "judgement", "decision making", "logic", "frameworks"], related: ["research-methods", "data-analysis"] },
  "design-creative": { id: "design-creative", name: "Design and creative craft", domain: "generic", aliases: ["design", "ui", "ux", "visual design", "prototyping", "wireframing", "illustration", "branding", "aesthetics", "art direction", "sketching", "typography"], related: ["technical-engineering", "research-methods"] },
  "technical-engineering": { id: "technical-engineering", name: "Technical engineering", domain: "generic", aliases: ["software", "programming", "api", "web", "frontend", "backend", "devops", "cloud", "infrastructure", "algorithms", "system design", "debugging", "testing", "version control", "compilers"], related: ["design-creative", "data-analysis"] },
  "business-operations": { id: "business-operations", name: "Business operations", domain: "generic", aliases: ["operations", "project management", "delivery", "scheduling", "planning", "procurement", "supply chain", "logistics", "inventory", "budgeting", "finance", "accounting", "pricing", "sales", "marketing", "strategy", "entrepreneurship", "vendor management"], related: ["leadership-collaboration", "data-analysis"] },
  "leadership-collaboration": { id: "leadership-collaboration", name: "Leadership and collaboration", domain: "generic", aliases: ["leadership", "teamwork", "collaboration", "mentoring", "coaching", "supervision", "stakeholder management", "negotiation", "delegation", "prioritisation", "time management", "detail orientation", "resilience", "adaptability", "empathy", "patience"], related: ["communication", "business-operations"] },
  "clinical-care": { id: "clinical-care", name: "Clinical care", domain: "healthcare-life-sciences", aliases: ["clinical", "patient care", "nursing", "diagnosis", "treatment", "therapy", "rehabilitation", "pharmacology", "vital signs", "wound care", "infection control", "patient education", "clinical reasoning", "anatomy", "physiology"], related: ["research-methods", "communication"] },
  "life-science-research": { id: "life-science-research", name: "Life science research", domain: "healthcare-life-sciences", aliases: ["laboratory", "experiments", "assays", "cell culture", "genomics", "biochemistry", "research methodology"], related: ["clinical-care", "data-analysis"] },
  "education-instruction": { id: "education-instruction", name: "Education and instruction", domain: "education-research", aliases: ["teaching", "instruction", "curriculum", "pedagogy", "lesson planning", "assessment", "classroom", "learning design", "coaching"], related: ["communication", "research-methods"] },
  "legal-governance": { id: "legal-governance", name: "Legal and governance", domain: "law-public-admin", aliases: ["law", "legal", "contracts", "compliance", "regulation", "ethics", "policy", "advocacy", "litigation", "paralegal", "rights", "justice", "governance", "audit"], related: ["business-operations", "research-methods"] },
  "domain-science": { id: "domain-science", name: "Domain science", domain: "science-mathematics", aliases: ["physics", "chemistry", "biology", "mathematics", "statistics theory", "scientific method", "laboratory science"], related: ["data-analysis", "research-methods"] },
  "aviation-operations": { id: "aviation-operations", name: "Aviation operations", domain: "hospitality-tourism", aliases: ["flight operations", "aeronautical", "aviation regulations", "air traffic", "crew resource management", "flight planning", "meteorology", "radiotelephony"], related: ["technical-engineering", "safety-management"] },
  "hospitality-service": { id: "hospitality-service", name: "Hospitality service", domain: "hospitality-tourism", aliases: ["guest service", "hotel operations", "restaurant service", "food and beverage", "tourism", "travel", "itinerary", "destination", "event management", "housekeeping", "revenue management hospitality"], related: ["business-operations", "communication"] },
  "fashion-lifestyle": { id: "fashion-lifestyle", name: "Fashion and lifestyle", domain: "fashion-lifestyle", aliases: ["fashion design", "textiles", "garments", "beauty", "cosmetics", "styling", "personal branding", "content creation", "social media", "aesthetics"], related: ["design-creative", "business-operations"] },
  "agriculture-animal": { id: "agriculture-animal", name: "Agriculture and animal sciences", domain: "agriculture-environment", aliases: ["agronomy", "crops", "soil", "irrigation", "livestock", "dairy", "poultry", "aquaculture", "veterinary", "animal health", "nutrition feeding", "breeding", "farm economics", "horticulture", "pest management"], related: ["domain-science", "business-operations"] },
  "environment-sustainability": { id: "environment-sustainability", name: "Environment and sustainability", domain: "agriculture-environment", aliases: ["environmental", "ecology", "pollution", "impact assessment", "sustainability", "esg", "carbon", "waste", "water", "climate", "conservation", "forestry"], related: ["domain-science", "legal-governance"] },
  "sports-performance": { id: "sports-performance", name: "Sports performance and medicine", domain: "sports-fitness", aliases: ["exercise science", "training programme", "fitness assessment", "rehabilitation", "sports medicine", "injury prevention", "return to sport", "nutrition for sport", "sports management", "event operations sports", "athlete welfare"], related: ["clinical-care", "education-instruction"] },
  "logistics-operations": { id: "logistics-operations", name: "Logistics and transport operations", domain: "logistics-transport", aliases: ["supply chain", "procurement", "inventory", "warehouse", "dispatch", "fleet", "transport", "freight", "distribution", "automation systems", "demand planning"], related: ["business-operations", "data-analysis"] },
  "media-creative": { id: "media-creative", name: "Media and creative production", domain: "media-entertainment", aliases: ["film", "video", "animation", "vfx", "screenwriting", "editing", "journalism", "content production", "storytelling media"], related: ["design-creative", "communication"] },
  "safety-management": { id: "safety-management", name: "Safety management", domain: "generic", aliases: ["safety", "risk management", "incident investigation", "compliance safety", "emergency response", "first aid", "hazard identification", "protective equipment", "sanitation"], related: ["analytical-thinking", "legal-governance"] },
};

/** Explicit skill-id -> competency/domain mapping for known and ambiguous skills. */
export const SKILL_COMPETENCIES: Record<string, { c: string; d: string }> = {
  // design / it
  "user-research": { c: "research-methods", d: "design-creative" },
  "market-research": { c: "research-methods", d: "business-management" },
  "usability-testing": { c: "research-methods", d: "design-creative" },
  "research-methods": { c: "research-methods", d: "generic" },
  "communication": { c: "communication", d: "generic" },
  "stakeholder-communication": { c: "communication", d: "generic" },
  "client-communication": { c: "communication", d: "generic" },
  "problem-solving": { c: "analytical-thinking", d: "generic" },
  "analytical-thinking": { c: "analytical-thinking", d: "generic" },
  "critical-thinking": { c: "analytical-thinking", d: "generic" },
  "prototyping": { c: "design-creative", d: "design-creative" },
  "technical-prototyping": { c: "design-creative", d: "it-software" },
  "system-design": { c: "technical-engineering", d: "it-software" },
  "version-control": { c: "technical-engineering", d: "it-software" },
  "data-analysis": { c: "data-analysis", d: "generic" },
  "sql": { c: "data-analysis", d: "generic" },
  "excel": { c: "data-analysis", d: "generic" },
  "machine-learning": { c: "data-analysis", d: "ai-data" },
  "model-evaluation": { c: "data-analysis", d: "ai-data" },
  "feature-engineering": { c: "data-analysis", d: "ai-data" },
  "nlp": { c: "data-analysis", d: "ai-data" },
  "computer-vision": { c: "data-analysis", d: "ai-data" },
  "data-visualization": { c: "data-analysis", d: "generic" },
  "dashboarding": { c: "data-analysis", d: "generic" },
  "statistics": { c: "data-analysis", d: "generic" },
  "experiment-design": { c: "research-methods", d: "generic" },
  "project-management": { c: "business-operations", d: "generic" },
  "stakeholder-management": { c: "leadership-collaboration", d: "generic" },
  "team-leadership": { c: "leadership-collaboration", d: "generic" },
  "negotiation": { c: "leadership-collaboration", d: "generic" },
  "mentoring": { c: "leadership-collaboration", d: "generic" },
  "time-management": { c: "leadership-collaboration", d: "generic" },
  "attention-to-detail": { c: "leadership-collaboration", d: "generic" },
  "emergency-response": { c: "safety-management", d: "generic" },
  "first-aid": { c: "safety-management", d: "generic" },
  "infection-control": { c: "clinical-care", d: "healthcare-life-sciences" },
  "patient-assessment": { c: "clinical-care", d: "healthcare-life-sciences" },
  "clinical-reasoning": { c: "clinical-care", d: "healthcare-life-sciences" },
  "pharmacology": { c: "clinical-care", d: "healthcare-life-sciences" },
  "vital-signs": { c: "clinical-care", d: "healthcare-life-sciences" },
  "wound-care": { c: "clinical-care", d: "healthcare-life-sciences" },
  "patient-education": { c: "clinical-care", d: "healthcare-life-sciences" },
  "physical-assessment": { c: "sports-performance", d: "sports-fitness" },
  "exercise-prescription": { c: "sports-performance", d: "sports-fitness" },
  "rehabilitation": { c: "sports-performance", d: "sports-fitness" },
  "return-to-sport": { c: "sports-performance", d: "sports-fitness" },
  "injury-prevention": { c: "sports-performance", d: "sports-fitness" },
  "sports-nutrition": { c: "sports-performance", d: "sports-fitness" },
  "athlete-welfare": { c: "sports-performance", d: "sports-fitness" },
  "clinical-assessment": { c: "clinical-care", d: "healthcare-life-sciences" },
  "injury-management": { c: "sports-performance", d: "sports-fitness" },
  "anatomy-physiology": { c: "clinical-care", d: "healthcare-life-sciences" },
  "prevention-screening": { c: "sports-performance", d: "sports-fitness" },
  "interdisciplinary-team": { c: "leadership-collaboration", d: "generic" },
  "sports-business": { c: "business-operations", d: "sports-fitness" },
  "event-operations": { c: "hospitality-service", d: "sports-fitness" },
  "marketing-sports": { c: "business-operations", d: "sports-fitness" },
  "governance-leadership": { c: "legal-governance", d: "generic" },
  "data-analytics-sports": { c: "data-analysis", d: "sports-fitness" },
  "design-fundamentals": { c: "design-creative", d: "fashion-lifestyle" },
  "textiles-knowledge": { c: "fashion-lifestyle", d: "fashion-lifestyle" },
  "tech-pack": { c: "design-creative", d: "fashion-lifestyle" },
  "visual-presentation": { c: "design-creative", d: "generic" },
  "sustainability-fashion": { c: "environment-sustainability", d: "fashion-lifestyle" },
  "beauty-techniques": { c: "fashion-lifestyle", d: "fashion-lifestyle" },
  "skin-hair-science": { c: "clinical-care", d: "healthcare-life-sciences" },
  "sanitation-safety": { c: "safety-management", d: "generic" },
  "client-consultation": { c: "communication", d: "generic" },
  "personal-branding": { c: "fashion-lifestyle", d: "fashion-lifestyle" },
  "content-creation": { c: "media-creative", d: "media-entertainment" },
  "audience-engagement": { c: "business-operations", d: "media-entertainment" },
  "styling-aesthetics": { c: "design-creative", d: "fashion-lifestyle" },
  "collaboration-commercial": { c: "business-operations", d: "media-entertainment" },
  "consistency-discipline": { c: "leadership-collaboration", d: "generic" },
  "crop-science": { c: "agriculture-animal", d: "agriculture-environment" },
  "soil-water": { c: "agriculture-animal", d: "agriculture-environment" },
  "pest-management": { c: "agriculture-animal", d: "agriculture-environment" },
  "farm-economics": { c: "business-operations", d: "agriculture-environment" },
  "mechanization": { c: "technical-engineering", d: "engineering-manufacturing" },
  "safety-environment": { c: "safety-management", d: "agriculture-environment" },
  "animal-health": { c: "agriculture-animal", d: "agriculture-environment" },
  "nutrition-feeding": { c: "agriculture-animal", d: "agriculture-environment" },
  "breeding-reproduction": { c: "agriculture-animal", d: "agriculture-environment" },
  "housing-management": { c: "agriculture-animal", d: "agriculture-environment" },
  "species-knowledge": { c: "agriculture-animal", d: "agriculture-environment" },
  "food-safety": { c: "safety-management", d: "agriculture-environment" },
  "environmental-science": { c: "environment-sustainability", d: "agriculture-environment" },
  "impact-assessment": { c: "environment-sustainability", d: "agriculture-environment" },
  "regulations-compliance": { c: "legal-governance", d: "generic" },
  "data-monitoring": { c: "data-analysis", d: "generic" },
  "sustainability-strategy": { c: "environment-sustainability", d: "generic" },
  "service-standards": { c: "hospitality-service", d: "hospitality-tourism" },
  "operations-management": { c: "business-operations", d: "generic" },
  "food-beverage": { c: "hospitality-service", d: "hospitality-tourism" },
  "revenue-management": { c: "business-operations", d: "generic" },
  "problem-resolution": { c: "analytical-thinking", d: "generic" },
  "destination-knowledge": { c: "hospitality-service", d: "hospitality-tourism" },
  "itinerary-design": { c: "hospitality-service", d: "hospitality-tourism" },
  "customer-service-travel": { c: "hospitality-service", d: "hospitality-tourism" },
  "pricing-packaging": { c: "business-operations", d: "generic" },
  "sustainability-travel": { c: "environment-sustainability", d: "hospitality-tourism" },
  "digital-travel": { c: "technical-engineering", d: "hospitality-tourism" },
  "aeronautical-knowledge": { c: "aviation-operations", d: "hospitality-tourism" },
  "safety-management-aviation": { c: "safety-management", d: "hospitality-tourism" },
  "flight-operations": { c: "aviation-operations", d: "hospitality-tourism" },
  "customer-service-aviation": { c: "hospitality-service", d: "hospitality-tourism" },
  "technical-aptitude": { c: "technical-engineering", d: "generic" },
  "communication-ops": { c: "communication", d: "generic" },
  "supply-chain-planning": { c: "logistics-operations", d: "logistics-transport" },
  "procurement": { c: "logistics-operations", d: "logistics-transport" },
  "inventory-management": { c: "logistics-operations", d: "logistics-transport" },
  "logistics-operations": { c: "logistics-operations", d: "logistics-transport" },
  "data-analysis-scm": { c: "data-analysis", d: "logistics-transport" },
  "risk-resilience": { c: "safety-management", d: "generic" },
  "fleet-management": { c: "logistics-operations", d: "logistics-transport" },
  "dispatch-operations": { c: "logistics-operations", d: "logistics-transport" },
  "regulatory-compliance": { c: "legal-governance", d: "generic" },
  "safety-driving": { c: "safety-management", d: "logistics-transport" },
  "customer-service-transit": { c: "hospitality-service", d: "logistics-transport" },
  "data-operations": { c: "data-analysis", d: "generic" },
  "warehouse-operations": { c: "logistics-operations", d: "logistics-transport" },
  "inventory-control": { c: "logistics-operations", d: "logistics-transport" },
  "safety-compliance": { c: "safety-management", d: "logistics-transport" },
  "automation-systems": { c: "technical-engineering", d: "logistics-transport" },
  "data-analytics-wh": { c: "data-analysis", d: "logistics-transport" },
  "team-supervision": { c: "leadership-collaboration", d: "generic" },
  "exercise-science": { c: "sports-performance", d: "sports-fitness" },
  "programming-design": { c: "sports-performance", d: "sports-fitness" },
  "assessment-testing": { c: "sports-performance", d: "sports-fitness" },
  "recovery-nutrition": { c: "sports-performance", d: "sports-fitness" },
  "movement-quality": { c: "sports-performance", d: "sports-fitness" },
  "coaching-communication": { c: "communication", d: "generic" },
};

/** Conservative regex fallback for skills not present in SKILL_COMPETENCIES. */
const FALLBACK_RULES: [RegExp, string][] = [
  [/research|literature|survey|interview|usability test|ethnograph|investigation/i, "research-methods"],
  [/communication|writing|presentation|stakeholder|client|counsel|report|document|exposition|pitch|storytell|facilitat|teach|training|mentor|public speak|negotiat|influence|brief/i, "communication"],
  [/data|sql|excel|spreadsheet|dashboard|analytics|statistic|report|metric|kpi|forecast|model|quantitative|biostat|bioinformatic|gis|python|pandas|tableau|power bi|machine learning|llm|nlp|computer vision|programming for/i, "data-analysis"],
  [/problem|critical|analytical|analysis|reasoning|diagnos|troubleshoot|root cause|debug|investigat|assess|evaluation|judg|decision|framework|logic|method/i, "analytical-thinking"],
  [/design|ui|ux|visual|brand|layout|typograph|color|colour|aesthetic|style|illustrat|sketch|prototyp|wireframe|figma|creative|art direction|motion|animation|3d|packaging|fashion|interior|costume|textile/i, "design-creative"],
  [/code|program|software|develop|engineering|api|web|app|frontend|backend|full.?stack|mobile|devops|cloud|docker|kubernetes|terraform|infrastructure|network|database|compiler|security|penetration|qa|selenium|playwright|version control|git|algorithm|architecture|technical/i, "technical-engineering"],
  [/manage|leadership|lead|team|supervis|coordinat|project|delivery|operation|schedul|planning|organis|admin|budget|finance|account|tax|pricing|cost|revenue|sales|marketing|business|strategy|entrepreneur|customer|vendor/i, "business-operations"],
  [/health|medical|clinical|patient|nurs|pharma|disease|treatment|therapy|rehab|anatom|physio|nutrition|veterinar|animal|crop|farm|agronom|soil|livestock|environment|sustainab|safety|emergency|first aid|infection|hygiene|sanitation|welfare/i, "domain-care-environment"],
  [/psycholog|counsel|mental|behavio|learn|teach|education|instruction|curriculum|pedagog|classroom/i, "education-instruction"],
  [/legal|law|contract|compliance|regulat|ethic|policy|advocacy|litigation|paralegal|rights|justice|governance|audit/i, "legal-governance"],
  [/physics|chemistry|biology|mathematic|laborator|experiment|scientific/i, "domain-science"],
  [/aviation|pilot|aircraft|flight|air traffic|cabin|aeronaut/i, "aviation-operations"],
  [/hotel|restaurant|hospitality|guest|tourism|travel|catering|chef|culinar/i, "hospitality-service"],
  [/fashion|apparel|garment|textile|beauty|cosmetic|salon|styling|makeup|hair/i, "fashion-lifestyle"],
  [/agriculture|farm|crop|livestock|dairy|poultry|fish|aquaculture|vet|horticul|agronom/i, "agriculture-animal"],
  [/sport|fitness|athlet|exercise|train|coach/i, "sports-performance"],
  [/warehouse|logistic|supply chain|dispatch|fleet|freight|inventory|procurement|transport/i, "logistics-operations"],
  [/film|video|animation|vfx|screenwrit|edit|journal|content production/i, "media-creative"],
  [/safety|risk|incident|hazard|emergency|ppe|steriliz|sanitation/i, "safety-management"],
  [/teamwork|collaboration|leadership|supervis|mentor|coach|manage|organis|detail|discipline|resilien|adaptab|empathy|patience|delegat|prioriti[sz]|time manag/i, "leadership-collaboration"],
];

const MAP_TO_TAG: Record<string, string> = {
  "domain-care-environment": "clinical-care",
  "education-instruction": "education-instruction",
  "domain-science": "domain-science",
};

export type SkillCompetency = { competency: string; domain: string; explicit: boolean };

/** Resolve a skill to its competency + domain. Explicit map wins; regex is the conservative fallback. */
export function skillCompetency(skill: SkillDef): SkillCompetency | null {
  const mapped = SKILL_COMPETENCIES[skill.id];
  if (mapped) return { competency: mapped.c, domain: mapped.d, explicit: true };
  const text = [skill.id, skill.name, ...skill.aliases].join(" ");
  for (const [re, id] of FALLBACK_RULES) {
    if (re.test(text)) {
      const comp = COMPETENCIES[MAP_TO_TAG[id] ?? id];
      return comp ? { competency: comp.id, domain: "generic", explicit: false } : null;
    }
  }
  return null;
}

const cache = new WeakMap<SkillDef, string[]>();

/** Normalized competency tags for a skill (explicit mapping first, regex fallback). */
export function competencyTags(skill: SkillDef): string[] {
  const hit = cache.get(skill);
  if (hit) return hit;
  const sc = skillCompetency(skill);
  const tags = sc ? [sc.competency] : [];
  cache.set(skill, tags);
  return tags;
}

/** Competency overlap between two tracks' skills (count of shared competencies, capped). */
export function competencyOverlap(a: SkillDef[], b: SkillDef[]): number {
  const bTags = new Set(b.flatMap(competencyTags));
  const shared = new Set<string>();
  for (const s of a) for (const t of competencyTags(s)) if (bTags.has(t)) shared.add(t);
  return shared.size;
}

/** Names of skills in `other` sharing at least one competency with `mine`. */
export function transferableSkillNames(mine: SkillDef[], other: SkillDef[], limit = 5): string[] {
  const myTags = new Set(mine.flatMap(competencyTags));
  const out: string[] = [];
  for (const s of other) {
    if (competencyTags(s).some((t) => myTags.has(t))) out.push(s.name);
    if (out.length >= limit) break;
  }
  return out;
}

/** Domains present in a skill list, from explicit mappings only. */
export function skillDomains(skills: SkillDef[]): Set<string> {
  const out = new Set<string>();
  for (const s of skills) {
    const sc = skillCompetency(s);
    if (sc?.explicit && sc.domain !== "generic") out.add(sc.domain);
  }
  return out;
}

/** True when `skill` is domain-specific and `domains` lacks its domain. */
export function isDomainGap(skill: SkillDef, domains: Set<string>): boolean {
  const sc = skillCompetency(skill);
  return Boolean(sc?.explicit && sc.domain !== "generic" && !domains.has(sc.domain));
}

/** Prerequisite edges between competencies (competency -> prerequisites it depends on). */
export const PREREQUISITES: Record<string, string[]> = {
  "data-analysis": ["analytical-thinking"],
  "technical-engineering": ["analytical-thinking"],
  "design-creative": ["research-methods"],
  "aviation-operations": ["safety-management", "technical-engineering"],
  "clinical-care": ["domain-science"],
  "sports-performance": ["clinical-care"],
  "agriculture-animal": ["domain-science"],
  "environment-sustainability": ["domain-science"],
  "logistics-operations": ["business-operations"],
  "hospitality-service": ["business-operations"],
  "fashion-lifestyle": ["design-creative"],
  "media-creative": ["design-creative"],
  "life-science-research": ["domain-science", "data-analysis"],
  "education-instruction": ["communication"],
  "legal-governance": ["analytical-thinking"],
};

export function competencyName(id: string): string {
  return COMPETENCIES[id]?.name ?? id;
}
