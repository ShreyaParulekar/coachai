/**
 * Career-family development models.
 *
 * Not every profession is measured by portfolio projects. These models define
 * how development, practice and evidence of progress look for each career
 * family, so recommendations stay profession-appropriate. Taxonomy tracks map
 * via industryId; unlisted/custom titles are guessed by keywords.
 */

export type FamilyProject = { title: string; description: string; level: "Beginner" | "Intermediate" | "Expert" };

export type CareerFamily = {
  id: string;
  /** Section heading in the report — portfolio wording only where it fits. */
  projectsTitle: string;
  /** Family-appropriate development activities used for custom/unprofiled roles. */
  activities: FamilyProject[];
  /** What counts as credible evidence of progress in this family. */
  evidence: string;
};

const portfolio = (id: string): CareerFamily => ({
  id,
  projectsTitle: "Practical projects",
  activities: [],
  evidence: "Case studies, prototypes and documented project work.",
});

const FAMILIES: Record<string, CareerFamily> = {
  "design-creative": portfolio("design-creative"),
  "it-software": portfolio("it-software"),
  "ai-data": portfolio("ai-data"),
  "cybersecurity": portfolio("cybersecurity"),
  "engineering-manufacturing": portfolio("engineering-manufacturing"),
  "architecture-construction": portfolio("architecture-construction"),
  "business-management": portfolio("business-management"),
  "finance-economics": {
    id: "finance-economics",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Financial modelling exercise", description: "Build a forecast model for a real company and defend assumptions.", level: "Beginner" },
      { title: "Valuation analysis", description: "Value a business using comparable and DCF approaches; write the rationale.", level: "Intermediate" },
      { title: "Investment memo", description: "Write a full buy/sell recommendation with risks and catalysts.", level: "Expert" },
    ],
    evidence: "Financial models, valuation work, analysis reports and certifications (e.g., CFA/FRM progress where relevant).",
  },
  "marketing-communications": portfolio("marketing-communications"),
  "media-entertainment": {
    id: "media-entertainment",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Short reported piece", description: "Report and write a documented news or video story on a beat you follow.", level: "Beginner" },
      { title: "Investigative feature", description: "Research, interview and fact-check a multi-source feature.", level: "Intermediate" },
      { title: "Showreel / published portfolio", description: "Assemble your best published or produced work with credits.", level: "Expert" },
    ],
    evidence: "Published articles/clips, bylines, showreels and verifiable reporting experience.",
  },
  "healthcare-life-sciences": {
    id: "healthcare-life-sciences",
    projectsTitle: "Clinical & practical development",
    activities: [
      { title: "Anatomy & physiology study", description: "Master the systems relevant to your intended specialty.", level: "Beginner" },
      { title: "Clinical skills lab practice", description: "Practise examination and procedural skills under supervision.", level: "Intermediate" },
      { title: "Supervised clinical posting", description: "Complete clinical rotations in your chosen discipline.", level: "Expert" },
    ],
    evidence: "Formal degrees, licensed qualifications and supervised clinical experience — never self-declared.",
  },
  "psychology-mental-health": {
    id: "psychology-mental-health",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Case formulation practice", description: "Analyse simulated cases using a recognised framework.", level: "Beginner" },
      { title: "Supervised practicum hours", description: "Accumulate supervised counselling/assessment hours.", level: "Intermediate" },
      { title: "Credentialled practice", description: "Pursue recognised certification and supervised practice.", level: "Expert" },
    ],
    evidence: "Degrees, supervised hours, certifications and ethical practice records.",
  },
  "education-research": {
    id: "education-research",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Lesson design", description: "Design and deliver a lesson with learning objectives and assessment.", level: "Beginner" },
      { title: "Classroom practicum", description: "Teach under supervision and collect feedback.", level: "Intermediate" },
      { title: "Action research project", description: "Run a small classroom research cycle and share findings.", level: "Expert" },
    ],
    evidence: "Teaching certifications, classroom experience and documented outcomes.",
  },
  "law-public-admin": {
    id: "law-public-admin",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Legal drafting exercise", description: "Draft a contract or opinion on a simulated matter.", level: "Beginner" },
      { title: "Moot court / case analysis", description: "Argue a case and write a legal memorandum.", level: "Intermediate" },
      { title: "Policy brief", description: "Research and draft policy analysis for a real issue.", level: "Expert" },
    ],
    evidence: "Law degrees, bar enrolment progress, internships and published analyses.",
  },
  "science-mathematics": {
    id: "science-mathematics",
    projectsTitle: "Research & practical activities",
    activities: [
      { title: "Lab technique practice", description: "Master core methods for your discipline.", level: "Beginner" },
      { title: "Independent research project", description: "Design, run and write up a small study.", level: "Intermediate" },
      { title: "Publication / thesis work", description: "Contribute to research output or a thesis.", level: "Expert" },
    ],
    evidence: "Degrees, lab experience, publications and research outputs.",
  },
  "hospitality-tourism": {
    id: "hospitality-tourism",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Service fundamentals", description: "Learn front/back-of-house service standards and food safety basics.", level: "Beginner" },
      { title: "Kitchen or operations shift", description: "Work real service shifts and learn station skills.", level: "Intermediate" },
      { title: "Specialisation & certification", description: "Pursue cuisine, sommelier or hospitality certifications.", level: "Expert" },
    ],
    evidence: "Industry experience, hygiene certifications and verifiable service track record.",
  },
  "fashion-lifestyle": portfolio("fashion-lifestyle"),
  "agriculture-environment": {
    id: "agriculture-environment",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Field fundamentals", description: "Learn crop/animal husbandry basics and safe handling.", level: "Beginner" },
      { title: "Supervised fieldwork", description: "Work seasons under experienced farmers or vets.", level: "Intermediate" },
      { title: "Specialisation certificate", description: "Pursue recognised agricultural or veterinary qualifications.", level: "Expert" },
    ],
    evidence: "Practical field experience, recognised qualifications and verified certifications.",
  },
  "sports-fitness": {
    id: "sports-fitness",
    projectsTitle: "Training & competition development",
    activities: [
      { title: "Structured training routine", description: "Establish consistent sport-specific drills, fitness and recovery habits.", level: "Beginner" },
      { title: "Match/competition practice", description: "Compete at local level; track performance and weaknesses.", level: "Intermediate" },
      { title: "High-performance pathway", description: "Train under qualified coaches; analyse match footage and progress to higher competition.", level: "Expert" },
    ],
    evidence: "Match records, tournament results, fitness tracking and coaching assessments — a portfolio is not required.",
  },
  "logistics-transport": portfolio("logistics-transport"),
  "entrepreneurship-independent": {
    id: "entrepreneurship-independent",
    projectsTitle: "Practical development activities",
    activities: [
      { title: "Customer discovery", description: "Interview potential customers and validate a problem.", level: "Beginner" },
      { title: "MVP launch", description: "Build and launch a minimal offer; measure real usage or sales.", level: "Intermediate" },
      { title: "Scale operations", description: "Grow revenue, team and systems for the venture.", level: "Expert" },
    ],
    evidence: "Revenue, customers, product milestones and verifiable business outcomes.",
  },
  "skilled-trades": {
    id: "skilled-trades",
    projectsTitle: "Trade practice & certification",
    activities: [
      { title: "Tool & safety fundamentals", description: "Learn tools, materials and workplace safety for your trade.", level: "Beginner" },
      { title: "Supervised job work", description: "Complete real jobs under a licensed tradesperson.", level: "Intermediate" },
      { title: "Trade certification", description: "Pursue recognised trade certification or apprenticeship completion.", level: "Expert" },
    ],
    evidence: "Apprenticeship records, trade certifications and verifiable job experience.",
  },
  "emerging-interdisciplinary": portfolio("emerging-interdisciplinary"),
  "defence-security": {
    id: "defence-security",
    projectsTitle: "Training & selection preparation",
    activities: [
      { title: "Eligibility & notification research", description: "Identify your service entry path and read the official recruitment notification.", level: "Beginner" },
      { title: "Exam & physical preparation", description: "Prepare for the relevant entrance exam and physical/medical standards.", level: "Intermediate" },
      { title: "Selection process", description: "Appear for selection stages per the official notification; track milestones.", level: "Expert" },
    ],
    evidence: "Examination results, selection milestones and official service records — always verify current requirements on official notifications.",
  },
  "public-safety-emergency": {
    id: "public-safety-emergency",
    projectsTitle: "Training & certification",
    activities: [
      { title: "Physical & knowledge foundation", description: "Build fitness and learn law/emergency basics for your service.", level: "Beginner" },
      { title: "Academy / training course", description: "Complete recognised police, fire or EMT training.", level: "Intermediate" },
      { title: "Recruitment & certification", description: "Appear for state recruitment; obtain required licences.", level: "Expert" },
    ],
    evidence: "Training certificates, licences, physical test results and verifiable service records.",
  },
  "performing-arts": {
    id: "performing-arts",
    projectsTitle: "Performance development",
    activities: [
      { title: "Craft fundamentals", description: "Daily practice: voice/body, script study, audition technique.", level: "Beginner" },
      { title: "Stage & screen work", description: "Perform in productions; collect footage and credits.", level: "Intermediate" },
      { title: "Showreel & representation", description: "Build a showreel and approach agents/management.", level: "Expert" },
    ],
    evidence: "Showreels, performance credits, reviews and representation — not a conventional portfolio.",
  },
  "gaming-esports": portfolio("gaming-esports"),
  "fine-arts-crafts": portfolio("fine-arts-crafts"),
  "social-community": {
    id: "social-community",
    projectsTitle: "Field practice & programme work",
    activities: [
      { title: "Community engagement", description: "Volunteer with local NGOs; learn needs assessment and documentation.", level: "Beginner" },
      { title: "Programme delivery", description: "Run activities under an organisation; track outcomes.", level: "Intermediate" },
      { title: "Credentialled practice", description: "Pursue social-work degrees, registration or specialisation.", level: "Expert" },
    ],
    evidence: "Field hours, programme outcomes, degrees/registration and references.",
  },
  "writing-language": {
    id: "writing-language",
    projectsTitle: "Published work & portfolio",
    activities: [
      { title: "Regular writing practice", description: "Publish short pieces; build a consistent voice.", level: "Beginner" },
      { title: "Client / editorial work", description: "Take paid or editorial assignments; meet deadlines.", level: "Intermediate" },
      { title: "Portfolio & reputation", description: "Assemble published clips and build client relationships.", level: "Expert" },
    ],
    evidence: "Published clips, bylines, client work and a writing portfolio.",
  },
};

const INDUSTRY_TO_FAMILY: Record<string, string> = {
  "design-creative": "design-creative",
  "architecture-construction": "architecture-construction",
  "it-software": "it-software",
  "ai-data": "ai-data",
  cybersecurity: "cybersecurity",
  "engineering-manufacturing": "engineering-manufacturing",
  "business-management": "business-management",
  "finance-economics": "finance-economics",
  "marketing-communications": "marketing-communications",
  "media-entertainment": "media-entertainment",
  "healthcare-life-sciences": "healthcare-life-sciences",
  "psychology-mental-health": "psychology-mental-health",
  "education-research": "education-research",
  "law-public-admin": "law-public-admin",
  "science-mathematics": "science-mathematics",
  "hospitality-tourism": "hospitality-tourism",
  "fashion-lifestyle": "fashion-lifestyle",
  "agriculture-environment": "agriculture-environment",
  "sports-fitness": "sports-fitness",
  "logistics-transport": "logistics-transport",
  "entrepreneurship-independent": "entrepreneurship-independent",
  "skilled-trades": "skilled-trades",
  "emerging-interdisciplinary": "emerging-interdisciplinary",
  "defence-security": "defence-security",
  "public-safety-emergency": "public-safety-emergency",
  "performing-arts": "performing-arts",
  "gaming-esports": "gaming-esports",
  "fine-arts-crafts": "fine-arts-crafts",
  "social-community": "social-community",
  "writing-language": "writing-language",
};

export function familyForIndustry(industryId: string | undefined): CareerFamily {
  const id = (industryId && INDUSTRY_TO_FAMILY[industryId]) || "emerging-interdisciplinary";
  return FAMILIES[id] ?? portfolio(id);
}

const TITLE_KEYWORDS: [RegExp, string][] = [
  [/badminton|cricket|football|athlete|player|sport|fitness|coach|umpire|referee|gymnast|swimmer|boxer|wrestler|tennis|chess/i, "sports-fitness"],
  [/army|navy|air force|coast guard|defence|military|commando|jawans?|agniveer/i, "defence-security"],
  [/police|detective|firefighter|fire |paramedic|emt|rescue|disaster|constable|inspector/i, "public-safety-emergency"],
  [/actor|actress|theatre|drama|dancer|singer|musician|performer|stage|voice/i, "performing-arts"],
  [/doctor|physician|nurse|surgeon|medical|dentist|pharmacist|vet|veterinar|physio/i, "healthcare-life-sciences"],
  [/teacher|professor|educator|tutor|lecturer|school/i, "education-research"],
  [/journalist|reporter|editor|writer|author|copywriter|translator|content/i, "writing-language"],
  [/chef|cook|baker|pastry|culinary|restaurant|hotel/i, "hospitality-tourism"],
  [/pilot|aviation|cabin crew|air traffic|aeronaut|airport|maritime|sailor|deck officer|naval architect|merchant navy/i, "hospitality-tourism"],
  [/engineer|mechanic|welder|electrician|plumber|technician|cnc|hvac/i, "engineering-manufacturing"],
  [/developer|programmer|software|engineer it|it |web|app|data scientist|analyst|devops|qa/i, "it-software"],
  [/designer|ux|ui|architect|artist|illustrator|photograph|animator|vfx|game/i, "design-creative"],
  [/accountant|finance|bank|investment|actuary|insurance|financial/i, "finance-economics"],
  [/lawyer|advocate|attorney|legal|judge|civil servant|ias|ips|policy|diplomat/i, "law-public-admin"],
  [/agronom|farm|crop|livestock|environment|forestry|climate|sustainab/i, "agriculture-environment"],
  [/entrepreneur|founder|business owner|startup|freelance|consultant/i, "entrepreneurship-independent"],
  [/electrician|plumber|welder|carpenter|mason|tailor|locksmith/i, "skilled-trades"],
  [/social worker|ngo|community|humanitarian|volunteer/i, "social-community"],
];

/** Guess a career family from a free-text title (used for unlisted/custom roles). */
export function guessFamilyFromTitle(title: string): CareerFamily {
  for (const [re, familyId] of TITLE_KEYWORDS) {
    if (re.test(title)) return FAMILIES[familyId] ?? portfolio(familyId);
  }
  return FAMILIES["emerging-interdisciplinary"];
}
