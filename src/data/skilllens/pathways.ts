/**
 * Education & Examination Pathways.
 *
 * Family-level pathway guidance with links to official sources and, where the
 * Entrance Roadmap already covers the exam, its slug. Coverage is family-level
 * — NOT 428 individually verified pathways. Eligibility is always marked for
 * verification against current official notifications; no invented dates.
 */

export type PathwayKind =
  | "degree" | "diploma" | "entrance-exam" | "recruitment" | "licensing" | "certification" | "alternative";

export type PathwayEntry = {
  kind: PathwayKind;
  title: string;
  level: "UG" | "PG" | "Diploma" | "Certification" | "Experience" | "Entry";
  purpose: string;
  eligibility?: string;
  route: string;
  officialUrl: string;
  /** Slug into exams.ts when the Entrance Roadmap covers this exam. */
  examSlug?: string;
  /** "official" = verified official source; "verify" = must confirm current details. */
  verification?: "official" | "verify";
  /** Required vs preferred vs optional — never present optional as mandatory. */
  requirement?: "required" | "preferred" | "optional" | "varies";
};

const KIND_LABEL: Record<PathwayKind, string> = {
  degree: "Degree", diploma: "Diploma", "entrance-exam": "Entrance exam",
  recruitment: "Recruitment exam", licensing: "Licensing", certification: "Certification", alternative: "Alternative route",
};
export { KIND_LABEL };

const u = (officialUrl: string, verification: "official" | "verify" = "official", requirement: PathwayEntry["requirement"] = "varies"): Omit<PathwayEntry, "kind" | "title" | "level" | "purpose" | "route"> =>
  ({ officialUrl, verification, requirement });

const ENTRIES: Record<string, PathwayEntry[]> = {
  "healthcare-life-sciences": [
    { kind: "degree", title: "MBBS / BAMS / Nursing / Allied health degree", level: "UG", purpose: "Recognised professional qualification for clinical roles.", route: "UG admission via NEET-UG (medical) or university merit for nursing/allied courses.", eligibility: "Class 12 with PCB; age limits per counselling rules.", examSlug: "neet-ug", ...u("https://nta.ac.in") },
    { kind: "licensing", title: "Medical / nursing / pharmacy registration", level: "Certification", purpose: "Legal authority to practise.", route: "Register with the statutory council after degree (NMC/state nursing councils/PCI).", eligibility: "Recognised degree + internship where required.", officialUrl: "https://www.nmc.org.in", verification: "verify" },
    { kind: "alternative", title: "Diploma / paramedical entry", level: "Diploma", purpose: "Faster entry into allied and emergency roles.", route: "State-board diplomas; recruitment via state health departments.", eligibility: "Varies by state and course.", officialUrl: "https://nhm.gov.in", verification: "verify" },
  ],
  "defence-security": [
    { kind: "degree", title: "Class 12 / equivalent (service-specific)", level: "UG", purpose: "Basic educational eligibility for most defence entries.", route: "NDA (Army/Navy/Air Force wing), CDS, AFCAT, INET or state recruitment depending on role.", eligibility: "Class 12 for NDA; graduation for CDS; varies by entry.", officialUrl: "https://www.upsc.gov.in", verification: "verify" },
    { kind: "recruitment", title: "NDA / CDS / AFCAT / INET selection", level: "Entry", purpose: "Formal selection for officer commissioning.", route: "UPSC/IAF/Indian Army official notifications; SSB, medical and physical standards.", eligibility: "Per official notification — verify each cycle.", officialUrl: "https://joinindianarmy.nic.in", verification: "verify" },
    { kind: "alternative", title: "Agneepath / sports / NCC entries", level: "Entry", purpose: "Non-standard entry routes for soldiers and specialists.", route: "Official recruitment rallies and sports quotas.", eligibility: "Varies; verify official notifications.", officialUrl: "https://joinindianarmy.nic.in", verification: "verify" },
  ],
  "public-safety-emergency": [
    { kind: "recruitment", title: "State police / fire / disaster recruitment", level: "Entry", purpose: "Formal selection for police, fire and emergency services.", route: "State recruitment boards; written exam + physical + medical standards.", eligibility: "Class 12 typically; physical/medical standards vary by service.", officialUrl: "https://www.police.gov.in", verification: "verify" },
    { kind: "degree", title: "B.Sc. / diploma in relevant field", level: "Diploma", purpose: "Preferred for technical, forensic and paramedical roles.", route: "University admission; CUET-UG for central universities.", eligibility: "Varies by role.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "licensing", title: "Service-specific certification", level: "Certification", purpose: "E.g., fire service certification, EMT licences.", route: "Recognised training academies and state certifications.", eligibility: "Course completion + practical assessment.", officialUrl: "https://ndma.gov.in", verification: "verify" },
  ],
  "sports-fitness": [
    { kind: "alternative", title: "Sports academy / SAI programmes", level: "Experience", purpose: "Structured talent development without mandatory academics.", route: "Sports Authority of India and state academies; talent identification trials.", eligibility: "Trial-based selection; age-group categories.", officialUrl: "https://sportsauthorityofindia.nic.in", verification: "verify" },
    { kind: "alternative", title: "School / state / national competitions", level: "Experience", purpose: "Progression through tournament pathway.", route: "School games → state meets → national championships via federations.", eligibility: "Open competition; federation rules apply.", officialUrl: "https://www.bcci.tv", verification: "verify" },
    { kind: "degree", title: "Sports science / coaching degrees (optional)", level: "UG", purpose: "For coaching, sports science or sports management careers.", route: "University admission; Khelo India University programmes.", eligibility: "Class 12; varies by university.", officialUrl: "https://kiu.ac.in", verification: "verify", requirement: "optional" },
  ],
  "it-software": [
    { kind: "degree", title: "B.Tech / B.E. / BCA / MCA / B.Sc. CS", level: "UG", purpose: "Standard academic route into software roles.", route: "JEE Main/Advanced (NITs/IITs), state CETs or university merit.", eligibility: "Class 12 PCM (or equivalent for BCA/B.Sc.).", officialUrl: "https://nta.ac.in", examSlug: "jee-main", requirement: "preferred" },
    { kind: "alternative", title: "Bootcamps / self-taught + portfolio", level: "Experience", purpose: "Common non-degree entry for developers.", route: "Build shipped projects; contribute to open source; clear skill assessments.", eligibility: "None formal — demonstrated skill.", officialUrl: "https://github.com", verification: "official", requirement: "optional" },
    { kind: "certification", title: "Cloud / vendor certifications (AWS, Azure, GCP)", level: "Certification", purpose: "Preferred for infrastructure and DevOps roles.", route: "Vendor certification exams.", eligibility: "Course completion; open to all.", officialUrl: "https://aws.amazon.com/certification", verification: "official", requirement: "optional" },
  ],
  "ai-data": [
    { kind: "degree", title: "B.Tech / M.Tech / M.Sc. in CS/AI/DS", level: "UG", purpose: "Core academic route for ML/DS roles.", route: "JEE Main, GATE (PG), CUET or university merit.", eligibility: "Class 12 STEM; PG needs relevant UG degree.", officialUrl: "https://gate2025.iitm.ac.in", examSlug: "gate", requirement: "preferred" },
    { kind: "certification", title: "ML specializations / Kaggle credentials", level: "Certification", purpose: "Demonstrate applied ML skill.", route: "Online certifications and competition credentials.", eligibility: "None formal.", officialUrl: "https://www.kaggle.com", verification: "official", requirement: "optional" },
  ],
  "finance-economics": [
    { kind: "degree", title: "B.Com / B.Sc. Economics / MBA Finance", level: "UG", purpose: "Standard route for analyst roles.", route: "CUET-UG / university merit; CAT for MBA.", eligibility: "Class 12 commerce or equivalent.", officialUrl: "https://iimcat.ac.in", examSlug: "cat", requirement: "preferred" },
    { kind: "certification", title: "CFA / FRM / actuarial exams (ACET/IFoA)", level: "Certification", purpose: "Preferred credentials for investment and actuarial tracks.", route: "Professional body exams; CFA needs UG degree + experience.", eligibility: "Varies; CFA requires degree + 4,000 hrs experience.", officialUrl: "https://www.cfainstitute.org", verification: "official", requirement: "preferred" },
    { kind: "recruitment", title: "Bank probationary officer exams", level: "Entry", purpose: "Formal entry into public-sector banking.", route: "IBPS/SBI notifications; prelims + mains.", eligibility: "Indian citizen; age/education per notification.", officialUrl: "https://www.ibps.in", verification: "verify" },
  ],
  "design-creative": [
    { kind: "degree", title: "B.Des / BFA / diploma in design", level: "UG", purpose: "Structured route; UCEED/CEED for top institutes.", route: "UCEED (UG), CEED (PG), NID/NIFT entrances or portfolio admission.", eligibility: "Class 12; portfolio for many institutes.", officialUrl: "https://uceed.iitb.ac.in", examSlug: "uceed", requirement: "preferred" },
    { kind: "alternative", title: "Self-taught + portfolio", level: "Experience", purpose: "Common entry for UI/UX and freelance design.", route: "Build case studies; Figma/community presence; internships.", eligibility: "None formal.", officialUrl: "https://www.figma.com", verification: "official", requirement: "optional" },
  ],
  "media-entertainment": [
    { kind: "degree", title: "BJMC / BMM / journalism & mass-comm degrees", level: "UG", purpose: "Academic route for journalism and media roles.", route: "CUET-UG or university merit; IIMC/IPU entrances.", eligibility: "Class 12.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "alternative", title: "Freelance / stringer work", level: "Experience", purpose: "Direct entry via bylines and clips.", route: "Pitch publications; local beats; build published clips.", eligibility: "None formal.", officialUrl: "https://www.reutersinstitute.ox.ac.uk", verification: "verify", requirement: "optional" },
  ],
  "writing-language": [
    { kind: "degree", title: "BA/MA English, linguistics, or journalism", level: "UG", purpose: "Academic grounding for writing careers.", route: "CUET-UG / university merit.", eligibility: "Class 12.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "alternative", title: "Published clips & client work", level: "Experience", purpose: "Primary credential for writers and editors.", route: "Publish, pitch, take assignments.", eligibility: "None formal.", officialUrl: "https://www.freelancersunion.org", verification: "verify", requirement: "optional" },
  ],
  "performing-arts": [
    { kind: "alternative", title: "Auditions & open calls", level: "Experience", purpose: "Primary entry for acting/performance.", route: "Auditions, casting calls, theatre groups, short films.", eligibility: "None formal.", officialUrl: "https://www.ftii.ac.in", verification: "verify", requirement: "varies" },
    { kind: "degree", title: "Drama/theatre/film institute programmes", level: "UG", purpose: "Formal training (FTII, NSD, state drama schools).", route: "Entrance exams or portfolio/interview per institute.", eligibility: "Varies; graduation often required.", officialUrl: "https://www.ftii.ac.in", verification: "verify", requirement: "preferred" },
  ],
  "law-public-admin": [
    { kind: "degree", title: "LLB (5-yr integrated / 3-yr) / LLM", level: "UG", purpose: "Required qualification for legal practice.", route: "CLAT (NLUs), state CETs or university merit.", eligibility: "Class 12 for 5-yr; any UG degree for 3-yr LLB.", officialUrl: "https://consortiumofnlus.ac.in", examSlug: "clat", requirement: "required" },
    { kind: "recruitment", title: "UPSC CSE / state civil services", level: "Entry", purpose: "Entry to civil services and policy roles.", route: "UPSC prelims+mains+interview; state PSC exams.", eligibility: "Indian citizen; graduation; age limits per rules.", officialUrl: "https://www.upsc.gov.in", verification: "verify" },
    { kind: "licensing", title: "Bar Council enrolment", level: "Certification", purpose: "Legal authority to practise law.", route: "Enrol with State Bar Council after LLB.", eligibility: "Recognised LLB degree.", officialUrl: "https://www.barcouncilofindia.org", verification: "verify" },
  ],
  "education-research": [
    { kind: "degree", title: "B.Ed / CTET-qualifying degree", level: "UG", purpose: "Standard teaching qualification.", route: "CTET/State TET for govt schools; B.Ed for private schools.", eligibility: "Graduation + B.Ed for most teaching posts.", officialUrl: "https://ctet.nic.in", verification: "verify" },
    { kind: "recruitment", title: "KVS/NVS/state teacher recruitment", level: "Entry", purpose: "Government teaching posts.", route: "CTET + state recruitment notifications.", eligibility: "TET qualification; age limits.", officialUrl: "https://kvsangathan.nic.in", verification: "verify" },
  ],
  "science-mathematics": [
    { kind: "degree", title: "B.Sc / integrated MSc / PhD", level: "UG", purpose: "Academic route for research and science roles.", route: "IISER Aptitude Test, NEST, JEE Advanced or university merit.", eligibility: "Class 12 PCM/PCB.", officialUrl: "https://iiseradmission.in", verification: "verify" },
    { kind: "recruitment", title: "CSIR-NET / GATE (for fellowships)", level: "Entry", purpose: "Junior research fellowships and lectureships.", route: "CSIR-NET or GATE scores per institute rules.", eligibility: "Relevant UG/PG degree.", officialUrl: "https://csirnet.nta.nic.in", examSlug: "gate", requirement: "preferred" },
  ],
  "engineering-manufacturing": [
    { kind: "degree", title: "B.Tech / BE / diploma engineering", level: "UG", purpose: "Standard qualification for engineering roles.", route: "JEE Main/Advanced, state CETs or polytechnic diplomas.", eligibility: "Class 12 PCM.", officialUrl: "https://nta.ac.in", examSlug: "jee-main", requirement: "preferred" },
    { kind: "alternative", title: "ITI / apprenticeship", level: "Experience", purpose: "Direct entry to technician and trade roles.", route: "ITI courses and industry apprenticeships (NAPS/NATS).", eligibility: "Class 10 typically.", officialUrl: "https://www.apprenticeshipindia.org", verification: "official", requirement: "optional" },
  ],
  "architecture-construction": [
    { kind: "degree", title: "B.Arch (5-yr)", level: "UG", purpose: "Required for registered architect practice.", route: "UCEED → B.Arch admission.", eligibility: "Class 12 with maths; NATA score for most institutes.", officialUrl: "https://nata.in", examSlug: "uceed", requirement: "required" },
    { kind: "licensing", title: "Council of Architecture registration", level: "Certification", purpose: "Legal authority to practise architecture.", route: "Register with CoA after B.Arch.", eligibility: "Recognised B.Arch degree.", officialUrl: "https://www.coa.gov.in", verification: "verify" },
  ],
  "cybersecurity": [
    { kind: "degree", title: "B.Tech / B.Sc. CS / cybersecurity degree", level: "UG", purpose: "Academic route into security roles.", route: "JEE/CUET/university merit.", eligibility: "Class 12 STEM.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "certification", title: "Security certifications (CEH, Security+, OSCP)", level: "Certification", purpose: "Standard credentials employers recognise.", route: "Vendor certification exams.", eligibility: "None formal for entry-level certs.", officialUrl: "https://www.eccouncil.org", verification: "official", requirement: "preferred" },
  ],
  "business-management": [
    { kind: "degree", title: "BBA / B.Com / MBA", level: "UG", purpose: "Standard route for management roles.", route: "CUET-UG / CAT for MBA.", eligibility: "Class 12; CAT needs UG degree.", officialUrl: "https://iimcat.ac.in", examSlug: "cat", requirement: "preferred" },
    { kind: "alternative", title: "MBA after work experience", level: "Experience", purpose: "Common route for experienced professionals.", route: "CAT/XAT/GMAT → MBA programmes.", eligibility: "UG degree + experience.", officialUrl: "https://iimcat.ac.in", examSlug: "cat", requirement: "preferred" },
  ],
  "marketing-communications": [
    { kind: "degree", title: "BBA Marketing / B.Com / mass-comm degrees", level: "UG", purpose: "Standard academic route.", route: "CUET-UG / university merit.", eligibility: "Class 12.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "certification", title: "Digital marketing certifications", level: "Certification", purpose: "Skill credentials for performance marketing roles.", route: "Google/Meta/vendor certifications.", eligibility: "None formal.", officialUrl: "https://skillshop.withgoogle.com", verification: "official", requirement: "optional" },
  ],
  "hospitality-tourism": [
    { kind: "degree", title: "B.Sc. Hospitality / IHM diplomas / NCHM JEE", level: "UG", purpose: "Structured route into hotel/culinary careers.", route: "NCHMCT JEE, IHM entrance tests or state polytechnics.", eligibility: "Class 12; varies by institute.", officialUrl: "https://nchmjee.iiitj.ac.in", verification: "verify", requirement: "preferred" },
    { kind: "alternative", title: "Apprenticeship / work experience", level: "Experience", purpose: "Direct entry via hotel chains and F&B operations.", route: "Industry apprenticeships; start as trainee.", eligibility: "None formal.", officialUrl: "https://www.apprenticeshipindia.org", verification: "official", requirement: "optional" },
  ],
  "fashion-lifestyle": [
    { kind: "degree", title: "NIFT/NID entrance → B.Des", level: "UG", purpose: "Structured design route.", route: "NIFT entrance / NID DAT.", eligibility: "Class 12.", officialUrl: "https://nift.ac.in", verification: "verify", requirement: "preferred" },
    { kind: "alternative", title: "Apprenticeship with designers/labels", level: "Experience", purpose: "Direct entry into fashion careers.", route: "Work with design houses; build portfolio.", eligibility: "None formal.", officialUrl: "https://www.nift.ac.in", verification: "verify", requirement: "optional" },
  ],
  "agriculture-environment": [
    { kind: "degree", title: "B.Sc. Agriculture / veterinary / environmental science", level: "UG", purpose: "Core qualification for sector roles.", route: "ICAR AIEEA, state CETs or university merit.", eligibility: "Class 12 PCB/PCM as specified.", officialUrl: "https://icar.org.in", verification: "verify" },
    { kind: "alternative", title: "Diploma / Krishi Vigyan Kendra training", level: "Diploma", purpose: "Field-level entry into agriculture extension.", route: "State agriculture departments; KVKs.", eligibility: "Class 10/12 varies.", officialUrl: "https://kvk.icar.gov.in", verification: "verify", requirement: "optional" },
  ],
  "logistics-transport": [
    { kind: "degree", title: "B.Sc. / B.Tech / MBA logistics or supply chain", level: "UG", purpose: "Structured route for management roles.", route: "CUET-UG / CAT / university merit.", eligibility: "Class 12; varies.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "alternative", title: "Vendor / fleet certifications & experience", level: "Certification", purpose: "Entry for operations and transport roles.", route: "Industry certifications; CDL-equivalent licences for drivers.", eligibility: "Varies by role.", officialUrl: "https://parivahan.gov.in", verification: "verify", requirement: "optional" },
  ],
  "entrepreneurship-independent": [
    { kind: "alternative", title: "Customer validation & MVP", level: "Experience", purpose: "Primary credential is the venture itself.", route: "Build, launch, measure;Startup India support programmes.", eligibility: "None formal.", officialUrl: "https://www.startupindia.gov.in", verification: "official", requirement: "varies" },
    { kind: "degree", title: "MBA / entrepreneurship programmes (optional)", level: "UG", purpose: "Structured learning for founders.", route: "CAT or university programmes.", eligibility: "Varies.", officialUrl: "https://iimcat.ac.in", examSlug: "cat", requirement: "optional" },
  ],
  "skilled-trades": [
    { kind: "alternative", title: "ITI / NSQF-aligned courses", level: "Diploma", purpose: "Primary qualification for trades.", route: "ITI after Class 10; state skill boards.", eligibility: "Class 10 typically.", officialUrl: "https://www.nsdcltd.org.in", verification: "verify", requirement: "preferred" },
    { kind: "alternative", title: "Apprenticeship (NAPS/NATS)", level: "Experience", purpose: "Paid on-the-job training recognised nationally.", route: "Apprenticeship India portal; employer tie-ups.", eligibility: "ITI or school leaving certificate.", officialUrl: "https://www.apprenticeshipindia.org", verification: "official", requirement: "optional" },
    { kind: "certification", title: "Trade certification (e.g., electrician licence)", level: "Certification", purpose: "Legal practice for regulated trades.", route: "State licensing boards after training.", eligibility: "Training + exam; varies by trade/state.", officialUrl: "https://www.indiacode.nic.in", verification: "verify" },
  ],
  "emerging-interdisciplinary": [
    { kind: "alternative", title: "Project portfolio & open-source work", level: "Experience", purpose: "Primary evidence for emerging fields.", route: "Build and publish projects; contribute to research.", eligibility: "None formal.", officialUrl: "https://github.com", verification: "official", requirement: "varies" },
    { kind: "degree", title: "Relevant UG/PG degree", level: "UG", purpose: "Academic route where one exists.", route: "CUET-UG / university merit.", eligibility: "Class 12.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
  ],
  "psychology-mental-health": [
    { kind: "degree", title: "MA/M.Sc. Psychology + MPhil/PhD", level: "PG", purpose: "Required for clinical practice.", route: "CUET-PG / university entrance; UGC NET for lectureship.", eligibility: "UG in psychology.", officialUrl: "https://ugcnet.nta.nic.in", verification: "verify" },
    { kind: "licensing", title: "Clinical registration (RCI/state councils)", level: "Certification", purpose: "Legal authority for therapy practice.", route: "Register after recognised degree + supervised hours.", eligibility: "Recognised degree + internship.", officialUrl: "https://rciindia.org", verification: "verify" },
  ],
  "social-community": [
    { kind: "degree", title: "MSW / BA Social Work", level: "UG", purpose: "Standard qualification for social work.", route: "CUET-UG / university merit.", eligibility: "Class 12.", officialUrl: "https://nta.ac.in", examSlug: "cuet-ug", requirement: "preferred" },
    { kind: "alternative", title: "NGO field experience & volunteering", level: "Experience", purpose: "Direct entry via programme work.", route: "Volunteer with registered NGOs; field placements.", eligibility: "None formal.", officialUrl: "https://ngodarpan.gov.in", verification: "verify", requirement: "optional" },
  ],
};

/** Role-specific pathway overrides (key = role id). */
const ROLE_OVERRIDES: Record<string, PathwayEntry[]> = {
  "army-officer": ENTRIES["defence-security"],
  "badminton-player": ENTRIES["sports-fitness"],
  "firefighter": ENTRIES["public-safety-emergency"],
  "doctor": ENTRIES["healthcare-life-sciences"],
  "veterinarian": [
    { kind: "degree", title: "B.V.Sc & AH / MVSc", level: "UG", purpose: "Required veterinary qualification.", route: "ICAR AIEEA / state vet entrance exams.", eligibility: "Class 12 PCB.", officialUrl: "https://icar.org.in", verification: "verify", requirement: "required" },
    { kind: "licensing", title: "Veterinary Council registration", level: "Certification", purpose: "Legal authority to practise veterinary medicine.", route: "Register with Veterinary Council of India / state councils.", eligibility: "Recognised B.V.Sc degree.", officialUrl: "https://vcic.gov.in", verification: "verify" },
  ],
  "ux-designer": [
    { kind: "degree", title: "B.Des / design courses", level: "UG", purpose: "Structured design education.", route: "UCEED/CEED or university design programmes.", eligibility: "Class 12.", officialUrl: "https://uceed.iitb.ac.in", examSlug: "uceed", requirement: "preferred" },
    { kind: "alternative", title: "Portfolio + internships", level: "Experience", purpose: "Common entry for UX/UI roles.", route: "Case studies, Figma work, design internships.", eligibility: "None formal — no mandatory national exam.", officialUrl: "https://www.nngroup.com", verification: "official", requirement: "optional" },
  ],
  "journalist": ENTRIES["media-entertainment"],
  "actor": ENTRIES["performing-arts"],
  "financial-analyst": ENTRIES["finance-economics"],
  "software-developer": ENTRIES["it-software"],
};

/**
 * Pathways for a role: role-specific override → industry family entries → [].
 */
export function pathwaysForFamily(familyId: string): PathwayEntry[] {
  return ENTRIES[familyId] ?? [];
}

export function pathwaysForRole(roleId: string, industryId?: string): PathwayEntry[] {
  if (ROLE_OVERRIDES[roleId]) return ROLE_OVERRIDES[roleId];
  if (industryId && ENTRIES[industryId]) return ENTRIES[industryId];
  return [];
}
