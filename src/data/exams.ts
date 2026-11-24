import type { SourceId } from "./sources";

export type ExamLevel = "UG" | "PG";
export type ExamStream = "Engineering" | "Medical" | "Design" | "Law" | "Management" | "General";

export type KeyDate = {
  label: string;
  /** Human-readable value exactly as published (may be a range or a month). */
  value: string;
  /** ISO date (start of range) used for sorting and status; omitted for unscheduled items. */
  iso?: string;
  /** ISO end date when the item is a window, e.g. an application period. */
  endIso?: string;
};

export type FeeRow = { category: string; amount: string };
export type PatternRow = { label: string; value: string };

export type Exam = {
  slug: string;
  name: string;
  fullName: string;
  conductingBody: string;
  level: ExamLevel;
  streams: ExamStream[];
  /** Cycle the details below describe. */
  cycle: string;
  /** "upcoming" = a notified cycle that has not finished; "previous" = latest published cycle has ended. */
  cycleStatus: "upcoming" | "previous";
  summary: string;
  leadsTo: string[];
  eligibility: string[];
  pattern: PatternRow[] | null;
  syllabus: string[] | null;
  applicationSteps: string[] | null;
  dates: KeyDate[];
  fees: FeeRow[] | null;
  feeNote?: string;
  selection: string[] | null;
  /** College slugs from colleges.ts that use this exam. */
  colleges: string[];
  participationNote?: string;
  officialUrl: string;
  sources: SourceId[];
  /** Fields we could not verify from an official source on the retrieval date. */
  unavailable?: string[];
};

export const exams: Exam[] = [
  {
    slug: "jee-main",
    name: "JEE (Main)",
    fullName: "Joint Entrance Examination (Main) 2027",
    conductingBody: "National Testing Agency (NTA)",
    level: "UG",
    streams: ["Engineering"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "National computer-based test in two sessions. Paper 1 is used for B.E./B.Tech. admissions at NITs, IIITs and other centrally funded institutions and as the screening test for JEE (Advanced). Paper 2A is for B.Arch. and Paper 2B for B.Planning.",
    leadsTo: ["B.E./B.Tech.", "B.Arch.", "B.Planning"],
    eligibility: [
      "No age limit for appearing in JEE (Main) 2027.",
      "Candidates who passed Class XII or equivalent in 2025 or 2026, or are appearing in 2027, may apply.",
      "Admitting institutes may apply their own age and qualifying-mark criteria.",
    ],
    pattern: [
      { label: "Mode", value: "Computer Based Test (Paper 1)" },
      { label: "Paper 1 subjects", value: "Physics, Chemistry, Mathematics" },
      { label: "Questions per subject", value: "20 MCQs (Section A) + 5 numerical questions (Section B)" },
      { label: "Marks", value: "100 per subject, 300 total" },
      { label: "Negative marking", value: "Minus one mark for an incorrect answer" },
      { label: "Duration", value: "3 hours (3 hours 30 minutes for B.Arch. and B.Planning together)" },
    ],
    syllabus: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Paper 2A (B.Arch.): Mathematics, Aptitude Test, Drawing Test (pen and paper)",
      "Paper 2B (B.Planning): Mathematics, Aptitude Test, Planning-based questions",
    ],
    applicationSteps: [
      "Apply online only on the NTA JEE (Main) website; one application number is used for both sessions.",
      "Upload photograph, signature and Class 10 certificate in the prescribed formats.",
      "Pay the session fee online by the published deadline.",
      "Use the correction window if needed, then download the city slip and admit card.",
    ],
    dates: [
      {
        label: "Session 1 applications",
        value: "24 Oct – 22 Nov 2026 (11:50 PM)",
        iso: "2026-10-24",
        endIso: "2026-11-22",
      },
      {
        label: "Session 1 late-fee window (₹500 extra)",
        value: "23 – 26 Nov 2026",
        iso: "2026-11-23",
        endIso: "2026-11-26",
      },
      { label: "Session 1 correction window", value: "27 – 29 Nov 2026", iso: "2026-11-27", endIso: "2026-11-29" },
      { label: "Session 1 city intimation slip", value: "30 Dec 2026", iso: "2026-12-30" },
      { label: "Session 1 admit card", value: "13 Jan 2027", iso: "2027-01-13" },
      {
        label: "Session 1 examination",
        value: "20, 21, 22, 23, 24 and 28 Jan 2027",
        iso: "2027-01-20",
        endIso: "2027-01-28",
      },
      { label: "Session 2 applications", value: "5 Jan – 3 Feb 2027", iso: "2027-01-05", endIso: "2027-02-03" },
      { label: "Session 2 admit card", value: "25 Mar 2027", iso: "2027-03-25" },
      { label: "Session 2 examination", value: "2 – 7 Apr 2027", iso: "2027-04-02", endIso: "2027-04-07" },
    ],
    fees: [
      { category: "General (male), one paper", amount: "₹1,000" },
      { category: "General (female), one paper", amount: "₹800" },
      { category: "Gen-EWS / OBC (NCL) (male), one paper", amount: "₹900" },
      { category: "Gen-EWS / OBC (NCL) (female), one paper", amount: "₹800" },
      { category: "SC / ST / PwD / PwBD / Third gender, one paper", amount: "₹500" },
    ],
    feeNote: "Fees for centres in India, per session. Higher fees apply for two papers and for centres outside India.",
    selection: [
      "NTA scores are computed per session; the best of the two sessions is used for ranking.",
      "Admission to NITs, IIITs and other participating institutes happens through joint counselling (JoSAA/CSAB), separate from NTA.",
    ],
    colleges: [],
    participationNote:
      "Participating NITs, IIITs and other institutes are listed by JoSAA each year. Coach AI does not yet carry that seat matrix.",
    officialUrl: "https://jeemain.nta.nic.in/",
    sources: ["jee-main-2027-ib", "jee-main-site"],
  },
  {
    slug: "jee-advanced",
    name: "JEE (Advanced)",
    fullName: "Joint Entrance Examination (Advanced)",
    conductingBody: "IITs, under the Joint Admission Board",
    level: "UG",
    streams: ["Engineering"],
    cycle: "2026",
    cycleStatus: "previous",
    summary:
      "Admission test for undergraduate programmes at the IITs. Candidates qualify to sit it through JEE (Main) Paper 1. The official site currently shows the completed 2026 cycle and JoSAA 2026 allotments.",
    leadsTo: ["B.Tech.", "B.S.", "Dual degree programmes at IITs"],
    eligibility: ["Eligibility for 2027 has not been published on the official website yet."],
    pattern: null,
    syllabus: null,
    applicationSteps: null,
    dates: [],
    fees: null,
    selection: ["Seats at IITs are allotted through JoSAA counselling."],
    colleges: ["iit-bombay", "iit-delhi", "iit-guwahati", "iit-hyderabad", "iit-roorkee"],
    officialUrl: "https://jeeadv.ac.in/",
    sources: ["jee-adv-site"],
    unavailable: ["2027 dates", "2027 eligibility", "Exam pattern", "Fees"],
  },
  {
    slug: "neet-ug",
    name: "NEET (UG)",
    fullName: "National Eligibility cum Entrance Test (UG) 2026",
    conductingBody: "National Testing Agency (NTA)",
    level: "UG",
    streams: ["Medical"],
    cycle: "2026",
    cycleStatus: "previous",
    summary:
      "Single national entrance test for MBBS, BDS, BAMS, BUMS, BSMS, BHMS and B.Sc. Nursing admissions. The 2027 bulletin has not been published yet; details below are from the 2026 bulletin.",
    leadsTo: ["MBBS", "BDS", "BAMS", "BUMS", "BSMS", "BHMS", "B.Sc. Nursing"],
    eligibility: [
      "Must have completed 17 years of age on or before 31 December of the year of admission (2026 bulletin).",
      "Qualifying percentile: 50th for unreserved, 40th for SC/ST/OBC, 45th for unreserved PwBD candidates.",
    ],
    pattern: [
      { label: "Answer sheet", value: "OMR answer sheet" },
      { label: "Questions", value: "180: Physics 45, Chemistry 45, Biology (Botany and Zoology) 90" },
      { label: "Marks", value: "720" },
      { label: "Duration", value: "180 minutes (2:00 PM to 5:00 PM)" },
      { label: "Languages", value: "13 languages" },
    ],
    syllabus: ["Physics", "Chemistry", "Biology (Botany and Zoology)"],
    applicationSteps: [
      "Apply online on the NTA NEET website and pay the fee by the deadline.",
      "Download the admit card and appear at the allotted centre.",
      "Counselling is conducted by MCC (All India quota), AACCC (AYUSH) and state authorities.",
    ],
    dates: [
      { label: "Last date for fee payment (2026)", value: "8 Mar 2026", iso: "2026-03-08" },
      { label: "Examination (2026)", value: "3 May 2026", iso: "2026-05-03" },
    ],
    fees: [
      { category: "General", amount: "₹1,700" },
      { category: "General-EWS / OBC-NCL", amount: "₹1,600" },
      { category: "SC / ST / PwBD / Third gender", amount: "₹1,000" },
    ],
    feeNote: "2026 fees for centres in India.",
    selection: [
      "Merit list is prepared from NEET (UG) scores; ties are broken by Biology, then Chemistry, then Physics marks.",
    ],
    colleges: [],
    participationNote: "Medical college lists are published by MCC, AACCC and state counselling authorities.",
    officialUrl: "https://neet.nta.nic.in/",
    sources: ["neet-ug-2026-ib", "neet-site"],
    unavailable: ["2027 dates", "2027 fees"],
  },
  {
    slug: "cuet-ug",
    name: "CUET (UG)",
    fullName: "Common University Entrance Test (UG) 2026",
    conductingBody: "National Testing Agency (NTA)",
    level: "UG",
    streams: ["General"],
    cycle: "2026",
    cycleStatus: "previous",
    summary:
      "Entrance test for undergraduate admissions at all Central Universities and other participating universities. The 2027 bulletin is not out yet; details are from the 2026 bulletin.",
    leadsTo: ["B.A.", "B.Sc.", "B.Com.", "Other undergraduate programmes at participating universities"],
    eligibility: [
      "No age limit for appearing in CUET (UG) 2026.",
      "Subject choices must match the eligibility rules of the programme and university you are applying to.",
    ],
    pattern: [
      { label: "Mode", value: "Computer Based Test" },
      { label: "Subjects offered", value: "37: 13 languages, 23 domain subjects, 1 General Aptitude Test" },
      { label: "Subjects per candidate", value: "Up to 5" },
      { label: "Questions", value: "50 per test paper, all compulsory" },
      { label: "Duration", value: "60 minutes per test paper" },
    ],
    syllabus: ["13 languages", "23 domain-specific subjects", "General Aptitude Test"],
    applicationSteps: [
      "Apply online on the CUET website and choose up to five subjects.",
      "Pay the fee, which depends on the number of subjects chosen.",
      "After results, apply separately to each university's admission portal.",
    ],
    dates: [
      { label: "Applications (2026)", value: "3 – 30 Jan 2026", iso: "2026-01-03", endIso: "2026-01-30" },
      { label: "Examination (2026)", value: "11 – 31 May 2026 (tentative)", iso: "2026-05-11", endIso: "2026-05-31" },
    ],
    fees: [
      { category: "General (UR), up to 3 subjects", amount: "₹1,000" },
      { category: "OBC-NCL / EWS, up to 3 subjects", amount: "₹900" },
      { category: "SC / ST / PwD / Third gender, up to 3 subjects", amount: "₹800" },
    ],
    feeNote: "2026 fees. Each additional subject costs ₹400 / ₹375 / ₹350 respectively.",
    selection: ["Each participating university publishes its own merit list and counselling process."],
    colleges: ["university-of-delhi", "jnu", "bhu", "jamia-millia-islamia"],
    officialUrl: "https://cuet.nta.nic.in/",
    sources: ["cuet-ug-2026-ib", "cuet-site"],
    unavailable: ["2027 dates", "2027 fees"],
  },
  {
    slug: "uceed",
    name: "UCEED",
    fullName: "Undergraduate Common Entrance Examination for Design 2027",
    conductingBody: "IIT Bombay",
    level: "UG",
    streams: ["Design"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "Qualifying examination for B.Des. admissions at IIT Bombay, IIT Delhi, IIT Guwahati, IIT Hyderabad, IIT Indore, IIT Roorkee and IIITDM Jabalpur.",
    leadsTo: ["B.Des."],
    eligibility: [
      "Passed Class XII (or equivalent) in 2026 or appearing in 2027.",
      "Students from all streams (Science, Commerce, Arts and Humanities) are eligible.",
    ],
    pattern: [
      { label: "Part A", value: "Computer-based, 200 marks, 2 hours: 14 NAT, 15 MSQ and 28 MCQ questions" },
      {
        label: "Part B",
        value: "100 marks, 1 hour: 2 questions on drawing and design aptitude, answered in a booklet",
      },
      { label: "Total time", value: "3 hours (9:00 AM to 12:00 noon)" },
    ],
    syllabus: [
      "Visualisation and spatial reasoning",
      "Practical and scientific knowledge",
      "Observation and design sensitivity",
      "Environment and society",
      "Analytical and logical reasoning",
      "Language",
      "Creativity",
      "Part B: drawing and design aptitude",
    ],
    applicationSteps: [
      "Register on the UCEED 2027 online portal and pay the fee.",
      "Download the admit card and appear for the test on 17 January 2027.",
      "After results, apply separately for B.Des. admission through the UCEED portal.",
    ],
    dates: [
      { label: "Registration opened", value: "1 Oct 2026", iso: "2026-10-01" },
      { label: "Regular registration closes (extended)", value: "5 Nov 2026", iso: "2026-11-05" },
      { label: "Late-fee registration closes", value: "10 Nov 2026, 5:00 PM", iso: "2026-11-10" },
      { label: "Examination", value: "17 Jan 2027 (Sunday), 9:00 AM – 12:00 noon", iso: "2027-01-17" },
    ],
    fees: [
      { category: "Indian nationals: female (all categories), SC, ST, PwD", amount: "₹2,000" },
      { category: "Indian nationals: all others", amount: "₹4,000" },
    ],
    feeNote: "A late fee of ₹500 applies to Indian nationals registering in the late window.",
    selection: [
      "UCEED rank lists are used for B.Des. seat allotment at participating institutes.",
      "Final eligibility and documents are verified by the admitting institute.",
    ],
    colleges: ["iit-bombay", "iit-delhi", "iit-guwahati", "iit-hyderabad", "iit-roorkee"],
    participationNote: "IIT Indore and IIITDM Jabalpur also admit through UCEED 2027.",
    officialUrl: "https://www.uceed.iitb.ac.in/2027/",
    sources: ["uceed-2027-site", "uceed-2027-brochure"],
  },
  {
    slug: "ceed",
    name: "CEED",
    fullName: "Common Entrance Examination for Design 2027",
    conductingBody: "IIT Bombay",
    level: "PG",
    streams: ["Design"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "Qualifying examination for M.Des. programmes at IISc Bangalore, several IITs and IIITDM Jabalpur and Kancheepuram, and for Ph.D. programmes at several design schools.",
    leadsTo: ["M.Des.", "Ph.D. in Design"],
    eligibility: [
      "Completed a degree, diploma or postgraduate programme of at least three years after Class 12, or appearing for its final examination by July 2027.",
      "Or passed the five-year Government Diploma in Art (G.D. Art) after Class 10 by July 2027.",
      "Admitting institutes may have additional criteria.",
    ],
    pattern: [
      { label: "Part A", value: "150 marks, 1 hour: NAT, MSQ and MCQ sections" },
      { label: "Part B", value: "100 marks, 2 hours: 5 questions on design, drawing and writing" },
      { label: "Shortlisting", value: "Part A marks shortlist candidates whose Part B is evaluated" },
      { label: "Final score", value: "0.25 × Part A + 0.75 × Part B" },
    ],
    syllabus: [
      "Visualisation and spatial reasoning",
      "Practical and scientific knowledge",
      "Observation and design sensitivity",
      "Environment and society",
      "Analytical and logical reasoning",
      "Language",
      "Creativity",
      "Art and design knowledge",
      "Design methods and practices",
      "Part B: drawing, creativity, communication",
    ],
    applicationSteps: [
      "Register on the CEED 2027 portal and pay the fee.",
      "Download the admit card from 1 January 2027 and appear for the test.",
      "After results, apply separately to each institute's M.Des. or Ph.D. admission process.",
    ],
    dates: [
      { label: "Registration closes (extended)", value: "5 Nov 2026", iso: "2026-11-05" },
      { label: "Late-fee registration", value: "6 – 10 Nov 2026, 5:00 PM", iso: "2026-11-06", endIso: "2026-11-10" },
      { label: "Admit card", value: "1 Jan 2027, 1:00 PM", iso: "2027-01-01" },
      { label: "Examination", value: "17 Jan 2027 (Sunday), 9:00 AM – 12:00 noon", iso: "2027-01-17" },
      { label: "Draft answer key (Part A)", value: "19 Jan 2027", iso: "2027-01-19" },
      { label: "Final answer key (Part A)", value: "26 Jan 2027", iso: "2027-01-26" },
      { label: "Part A cut-off announced", value: "4 Feb 2027", iso: "2027-02-04" },
    ],
    fees: [
      { category: "Women candidates", amount: "₹2,000" },
      { category: "SC / ST / PwD candidates", amount: "₹2,000" },
      { category: "All other candidates", amount: "₹4,000" },
    ],
    feeNote: "A late fee of ₹500 applies in the late registration window.",
    selection: ["Each institute shortlists using CEED scores and may hold its own tests or interviews."],
    colleges: ["iisc-bangalore", "iit-bombay", "iit-delhi", "iit-guwahati", "iit-hyderabad", "iit-roorkee"],
    participationNote:
      "IIT Gandhinagar, IIT Jodhpur, IIT Kanpur, IIITDM Jabalpur and IIITDM Kancheepuram also accept CEED.",
    officialUrl: "https://www.ceed.iitb.ac.in/2027/",
    sources: ["ceed-2027-site", "ceed-2027-brochure"],
  },
  {
    slug: "niftee",
    name: "NIFTEE",
    fullName: "NIFT Entrance Examination 2027",
    conductingBody: "National Testing Agency (NTA) for NIFT",
    level: "UG",
    streams: ["Design"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "Entrance examination for B.Des., B.F.Tech., M.Des., M.F.M. and M.F.Tech. programmes across NIFT campuses. Covers both undergraduate and postgraduate admissions.",
    leadsTo: ["B.Des.", "B.F.Tech.", "M.Des.", "M.F.M.", "M.F.Tech."],
    eligibility: [
      "UG programmes: maximum age below 24 years as on 1 August 2027, relaxable by 5 years for SC, ST and PwD candidates.",
      "Programme-specific qualifying requirements are listed in the NIFT prospectus.",
    ],
    pattern: [
      { label: "GAT (General Ability Test)", value: "Computer Based Test" },
      { label: "CAT (Creative Ability Test)", value: "Pen and paper" },
      { label: "Stage 2", value: "Situation Test (B.Des.) or Personal Interview (PG programmes)" },
    ],
    syllabus: ["General Ability Test", "Creative Ability Test (design programmes)"],
    applicationSteps: [
      "Apply online at exams.nta.nic.in/niftee and pay the fee.",
      "Download the city slip and admit card, then appear for GAT and CAT.",
      "Shortlisted candidates attend the Situation Test or Personal Interview.",
    ],
    dates: [
      { label: "Applications open", value: "16 Oct – 16 Nov 2026", iso: "2026-10-16", endIso: "2026-11-16" },
      { label: "Last date with late fee (₹5,000 extra)", value: "21 Nov 2026", iso: "2026-11-21" },
      { label: "Correction window", value: "22 – 25 Nov 2026", iso: "2026-11-22", endIso: "2026-11-25" },
      { label: "Admit card", value: "4 Jan 2027", iso: "2027-01-04" },
      { label: "GAT and CAT examination", value: "10 Jan 2027", iso: "2027-01-10" },
      { label: "Stage 1 result", value: "February / March 2027" },
      { label: "Situation Test / Interview", value: "March / April 2027" },
      { label: "Final result", value: "First week of May 2027" },
    ],
    fees: [
      { category: "Open / Open-EWS / OBC (NCL)", amount: "₹2,000" },
      { category: "SC / ST / PwD", amount: "₹500" },
      { category: "Open / EWS / OBC (NCL), two programmes", amount: "₹3,000" },
      { category: "SC / ST / PwD, two programmes", amount: "₹750" },
      { category: "NRI / Foreign National / OCI / SAARC", amount: "₹11,100" },
    ],
    selection: [
      "B.Des.: GAT and CAT, followed by a Situation Test.",
      "B.F.Tech.: GAT.",
      "M.Des.: GAT (Section A), CAT and Personal Interview.",
      "M.F.M.: GAT (Sections A and B) and Personal Interview.",
    ],
    colleges: ["nift-delhi", "nift-mumbai", "nift-bengaluru"],
    participationNote:
      "NIFT 2027 lists 20 campuses including Bengaluru, Chennai, Delhi, Gandhinagar, Hyderabad, Kolkata, Mumbai and Srinagar.",
    officialUrl: "https://nift.ac.in/admissions",
    sources: ["niftee-2027-ib", "nift-2027-prospectus", "nift-admissions"],
  },
  {
    slug: "clat",
    name: "CLAT",
    fullName: "Common Law Admission Test 2027",
    conductingBody: "Consortium of National Law Universities",
    level: "UG",
    streams: ["Law"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "Admission test for five-year integrated LL.B. (UG) and LL.M. (PG) programmes at the Consortium's member National Law Universities. The Consortium has announced the date; detailed rules are to be notified.",
    leadsTo: ["Five-year integrated LL.B.", "LL.M."],
    eligibility: ["Detailed eligibility for CLAT 2027 will be notified by the Consortium."],
    pattern: null,
    syllabus: null,
    applicationSteps: ["Apply on the Consortium's online portal before the closing date."],
    dates: [
      { label: "Applications open", value: "3 Aug 2026", iso: "2026-08-03", endIso: "2026-10-31" },
      { label: "Last date for applications", value: "31 Oct 2026", iso: "2026-10-31" },
      { label: "Examination", value: "6 Dec 2026 (Sunday), 2:00 – 4:00 PM", iso: "2026-12-06" },
    ],
    fees: null,
    selection: ["Seats at member NLUs are allotted through Consortium counselling based on CLAT merit."],
    colleges: ["nls-bengaluru", "nalsar-hyderabad"],
    participationNote: "Twenty-six National Law Universities are members of the Consortium.",
    officialUrl: "https://consortiumofnlus.ac.in/",
    sources: ["clat-2027-press", "clat-site"],
    unavailable: ["Eligibility details", "Exam pattern", "Fees"],
  },
  {
    slug: "gate",
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering 2027",
    conductingBody: "IIT Madras (Organising Institute)",
    level: "PG",
    streams: ["Engineering"],
    cycle: "2027",
    cycleStatus: "upcoming",
    summary:
      "National test used for M.Tech./M.E., direct Ph.D. admissions and by some public-sector recruiters. Candidates can take one paper or an allowed two-paper combination.",
    leadsTo: ["M.Tech.", "M.E.", "M.S. (by research)", "Ph.D."],
    eligibility: [
      "Currently in the third or higher year of any undergraduate degree programme, or",
      "Completed a government-approved degree in Engineering, Technology, Architecture, Science, Commerce, Arts or Humanities.",
    ],
    pattern: null,
    syllabus: null,
    applicationSteps: [
      "Register on GOAPS (GATE Online Application Processing System).",
      "Fix any scrutiny defects flagged on your application before the deadline.",
      "Download the admit card and appear on your allotted date.",
    ],
    dates: [
      { label: "Applications opened (GOAPS)", value: "2 Sep 2026", iso: "2026-09-02" },
      { label: "Regular registration closed", value: "5 Oct 2026", iso: "2026-10-05" },
      { label: "Late-fee registration closed", value: "12 Oct 2026", iso: "2026-10-12" },
      { label: "Application rectification closes", value: "30 Nov 2026", iso: "2026-11-30" },
      { label: "City allotment", value: "4 Jan 2027", iso: "2027-01-04" },
      { label: "Examinations", value: "6, 7, 13, 14, 20 and 21 Feb 2027", iso: "2027-02-06", endIso: "2027-02-21" },
      { label: "Results", value: "19 Mar 2027", iso: "2027-03-19" },
    ],
    fees: null,
    feeNote: "The official fee table is marked “to be updated”, so fees are not shown.",
    selection: ["Each institute or PSU runs its own admission or recruitment process using GATE scores."],
    colleges: ["iisc-bangalore", "iit-bombay", "iit-delhi"],
    officialUrl: "https://gate2027.iitm.ac.in/",
    sources: ["gate-2027-dates", "gate-2027-eligibility"],
    unavailable: ["Exam pattern", "Paper-wise syllabus (see official site)", "Fees"],
  },
  {
    slug: "cat",
    name: "CAT",
    fullName: "Common Admission Test",
    conductingBody: "Indian Institutes of Management",
    level: "PG",
    streams: ["Management"],
    cycle: "2026",
    cycleStatus: "upcoming",
    summary:
      "Admission test for postgraduate management programmes at the IIMs and other business schools that accept CAT scores.",
    leadsTo: ["MBA / PGP at IIMs", "Other management programmes accepting CAT"],
    eligibility: ["Coach AI could not read the eligibility rules from the official site. Check iimcat.ac.in."],
    pattern: null,
    syllabus: null,
    applicationSteps: null,
    dates: [],
    fees: null,
    selection: null,
    colleges: [],
    officialUrl: "https://iimcat.ac.in/",
    sources: ["cat-site"],
    unavailable: ["Dates", "Eligibility", "Exam pattern", "Fees"],
  },
];

export function getExam(slug: string): Exam | undefined {
  return exams.find((e) => e.slug === slug);
}
