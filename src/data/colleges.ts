import type { SourceId } from "./sources";

export type CollegeProgramme = { name: string; level: "UG" | "PG" | "Doctoral"; exams: string[] };

export type College = {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  type: string;
  streams: string[];
  programmes: CollegeProgramme[];
  admission: string[];
  officialUrl: string;
  sources: SourceId[];
};

export const colleges: College[] = [
  {
    slug: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    shortName: "IIT Bombay",
    city: "Mumbai",
    state: "Maharashtra",
    type: "Institute of National Importance",
    streams: ["Engineering", "Design"],
    programmes: [
      { name: "B.Tech. and other undergraduate programmes", level: "UG", exams: ["jee-advanced"] },
      { name: "B.Des.", level: "UG", exams: ["uceed"] },
      {
        name: "M.Des. (IDC School of Design): Animation, Communication, Industrial, Interaction, Mobility and Vehicle Design",
        level: "PG",
        exams: ["ceed"],
      },
      { name: "M.Tech. and research programmes", level: "PG", exams: ["gate"] },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: [
      "B.Des.: UCEED rank, followed by seat allotment through the UCEED portal.",
      "M.Des.: CEED score for shortlisting; the institute may hold further tests or interviews.",
      "B.Tech.: JEE (Advanced) rank and JoSAA counselling.",
    ],
    officialUrl: "https://www.iitb.ac.in",
    sources: ["uceed-2027-site", "ceed-2027-brochure", "jee-adv-site"],
  },
  {
    slug: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    city: "New Delhi",
    state: "Delhi",
    type: "Institute of National Importance",
    streams: ["Engineering", "Design"],
    programmes: [
      { name: "B.Tech. and other undergraduate programmes", level: "UG", exams: ["jee-advanced"] },
      { name: "B.Des.", level: "UG", exams: ["uceed"] },
      { name: "M.Des. in Industrial Design", level: "PG", exams: ["ceed"] },
      { name: "M.Tech. and research programmes", level: "PG", exams: ["gate"] },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: [
      "B.Des.: UCEED rank.",
      "M.Des.: CEED score, followed by the department's own selection process.",
      "B.Tech.: JEE (Advanced) rank and JoSAA counselling.",
    ],
    officialUrl: "https://home.iitd.ac.in/",
    sources: ["uceed-2027-site", "ceed-2027-brochure", "jee-adv-site"],
  },
  {
    slug: "iit-guwahati",
    name: "Indian Institute of Technology Guwahati",
    shortName: "IIT Guwahati",
    city: "Guwahati",
    state: "Assam",
    type: "Institute of National Importance",
    streams: ["Engineering", "Design"],
    programmes: [
      { name: "B.Tech. and other undergraduate programmes", level: "UG", exams: ["jee-advanced"] },
      { name: "B.Des.", level: "UG", exams: ["uceed"] },
      { name: "M.Des. in Design", level: "PG", exams: ["ceed"] },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: [
      "B.Des.: UCEED rank.",
      "M.Des.: CEED score and institute selection.",
      "B.Tech.: JEE (Advanced) and JoSAA.",
    ],
    officialUrl: "https://www.iitg.ac.in",
    sources: ["uceed-2027-site", "ceed-2027-brochure", "jee-adv-site"],
  },
  {
    slug: "iit-hyderabad",
    name: "Indian Institute of Technology Hyderabad",
    shortName: "IIT Hyderabad",
    city: "Sangareddy (Hyderabad)",
    state: "Telangana",
    type: "Institute of National Importance",
    streams: ["Engineering", "Design"],
    programmes: [
      { name: "B.Tech. and other undergraduate programmes", level: "UG", exams: ["jee-advanced"] },
      { name: "B.Des.", level: "UG", exams: ["uceed"] },
      {
        name: "M.Des.: Visual Design, Product Design, Interaction Design, Photography, Film and Animation",
        level: "PG",
        exams: ["ceed"],
      },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: [
      "B.Des.: UCEED rank.",
      "M.Des.: CEED score and institute selection.",
      "B.Tech.: JEE (Advanced) and JoSAA.",
    ],
    officialUrl: "https://www.iith.ac.in",
    sources: ["uceed-2027-site", "ceed-2027-brochure", "jee-adv-site"],
  },
  {
    slug: "iit-roorkee",
    name: "Indian Institute of Technology Roorkee",
    shortName: "IIT Roorkee",
    city: "Roorkee",
    state: "Uttarakhand",
    type: "Institute of National Importance",
    streams: ["Engineering", "Design"],
    programmes: [
      { name: "B.Tech. and other undergraduate programmes", level: "UG", exams: ["jee-advanced"] },
      { name: "B.Des.", level: "UG", exams: ["uceed"] },
      { name: "M.Des. in Industrial Design", level: "PG", exams: ["ceed"] },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: [
      "B.Des.: UCEED rank.",
      "M.Des.: CEED score and institute selection.",
      "B.Tech.: JEE (Advanced) and JoSAA.",
    ],
    officialUrl: "https://www.iitr.ac.in",
    sources: ["uceed-2027-site", "ceed-2027-brochure", "jee-adv-site"],
  },
  {
    slug: "iisc-bangalore",
    name: "Indian Institute of Science",
    shortName: "IISc Bangalore",
    city: "Bengaluru",
    state: "Karnataka",
    type: "Institute of National Importance",
    streams: ["Design", "Engineering", "Science"],
    programmes: [
      {
        name: "M.Des. in Product Design, Development and Management (Department of Design and Manufacturing)",
        level: "PG",
        exams: ["ceed"],
      },
      { name: "M.Tech. and research programmes", level: "PG", exams: ["gate"] },
      { name: "Ph.D. in Design", level: "Doctoral", exams: ["ceed"] },
    ],
    admission: ["M.Des.: CEED score, followed by the department's selection process."],
    officialUrl: "https://www.iisc.ac.in",
    sources: ["ceed-2027-brochure"],
  },
  {
    slug: "nift-delhi",
    name: "National Institute of Fashion Technology, New Delhi",
    shortName: "NIFT Delhi",
    city: "New Delhi",
    state: "Delhi",
    type: "Statutory institute (NIFT Act, 2006)",
    streams: ["Design"],
    programmes: [
      { name: "B.Des.", level: "UG", exams: ["niftee"] },
      { name: "B.F.Tech.", level: "UG", exams: ["niftee"] },
      { name: "M.Des. / M.F.M. / M.F.Tech.", level: "PG", exams: ["niftee"] },
    ],
    admission: [
      "B.Des.: GAT and CAT, then Situation Test.",
      "M.F.M.: GAT and Personal Interview.",
      "Programme availability varies by campus; check the prospectus seat matrix.",
    ],
    officialUrl: "https://nift.ac.in/admissions",
    sources: ["niftee-2027-ib", "nift-2027-prospectus"],
  },
  {
    slug: "nift-mumbai",
    name: "National Institute of Fashion Technology, Mumbai",
    shortName: "NIFT Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    type: "Statutory institute (NIFT Act, 2006)",
    streams: ["Design"],
    programmes: [
      { name: "B.Des.", level: "UG", exams: ["niftee"] },
      { name: "B.F.Tech.", level: "UG", exams: ["niftee"] },
      { name: "M.Des. / M.F.M. / M.F.Tech.", level: "PG", exams: ["niftee"] },
    ],
    admission: [
      "Selection follows the NIFTEE 2027 process for each programme.",
      "Programme availability varies by campus; check the prospectus seat matrix.",
    ],
    officialUrl: "https://nift.ac.in/admissions",
    sources: ["niftee-2027-ib", "nift-2027-prospectus"],
  },
  {
    slug: "nift-bengaluru",
    name: "National Institute of Fashion Technology, Bengaluru",
    shortName: "NIFT Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    type: "Statutory institute (NIFT Act, 2006)",
    streams: ["Design"],
    programmes: [
      { name: "B.Des.", level: "UG", exams: ["niftee"] },
      { name: "B.F.Tech.", level: "UG", exams: ["niftee"] },
      { name: "M.Des. / M.F.M. / M.F.Tech.", level: "PG", exams: ["niftee"] },
    ],
    admission: [
      "Selection follows the NIFTEE 2027 process for each programme.",
      "Programme availability varies by campus; check the prospectus seat matrix.",
    ],
    officialUrl: "https://nift.ac.in/admissions",
    sources: ["niftee-2027-ib", "nift-2027-prospectus"],
  },
  {
    slug: "university-of-delhi",
    name: "University of Delhi",
    shortName: "Delhi University",
    city: "New Delhi",
    state: "Delhi",
    type: "Central University",
    streams: ["General"],
    programmes: [{ name: "Undergraduate programmes (admission through CUET UG)", level: "UG", exams: ["cuet-ug"] }],
    admission: ["Apply through the university's own admission portal using CUET (UG) scores."],
    officialUrl: "https://www.du.ac.in",
    sources: ["cuet-ug-2026-ib"],
  },
  {
    slug: "jnu",
    name: "Jawaharlal Nehru University",
    shortName: "JNU",
    city: "New Delhi",
    state: "Delhi",
    type: "Central University",
    streams: ["General"],
    programmes: [{ name: "Undergraduate programmes (admission through CUET UG)", level: "UG", exams: ["cuet-ug"] }],
    admission: ["Apply through the university's own admission portal using CUET (UG) scores."],
    officialUrl: "https://www.jnu.ac.in",
    sources: ["cuet-ug-2026-ib"],
  },
  {
    slug: "bhu",
    name: "Banaras Hindu University",
    shortName: "BHU",
    city: "Varanasi",
    state: "Uttar Pradesh",
    type: "Central University",
    streams: ["General"],
    programmes: [{ name: "Undergraduate programmes (admission through CUET UG)", level: "UG", exams: ["cuet-ug"] }],
    admission: ["Apply through the university's own admission portal using CUET (UG) scores."],
    officialUrl: "https://www.bhu.ac.in",
    sources: ["cuet-ug-2026-ib"],
  },
  {
    slug: "jamia-millia-islamia",
    name: "Jamia Millia Islamia",
    shortName: "Jamia Millia Islamia",
    city: "New Delhi",
    state: "Delhi",
    type: "Central University",
    streams: ["General"],
    programmes: [{ name: "Undergraduate programmes (admission through CUET UG)", level: "UG", exams: ["cuet-ug"] }],
    admission: ["Apply through the university's own admission portal using CUET (UG) scores."],
    officialUrl: "https://www.jmi.ac.in",
    sources: ["cuet-ug-2026-ib"],
  },
  {
    slug: "nls-bengaluru",
    name: "National Law School of India University",
    shortName: "NLSIU Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    type: "National Law University",
    streams: ["Law"],
    programmes: [
      { name: "Five-year integrated LL.B.", level: "UG", exams: ["clat"] },
      { name: "LL.M.", level: "PG", exams: ["clat"] },
    ],
    admission: ["Member of the Consortium of NLUs; seats are allotted through CLAT counselling."],
    officialUrl: "https://www.nls.ac.in/",
    sources: ["clat-site"],
  },
  {
    slug: "nalsar-hyderabad",
    name: "NALSAR University of Law",
    shortName: "NALSAR Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    type: "National Law University",
    streams: ["Law"],
    programmes: [
      { name: "Five-year integrated LL.B.", level: "UG", exams: ["clat"] },
      { name: "LL.M.", level: "PG", exams: ["clat"] },
    ],
    admission: ["Member of the Consortium of NLUs; seats are allotted through CLAT counselling."],
    officialUrl: "https://www.nalsar.ac.in/",
    sources: ["clat-site"],
  },
];

export function getCollege(slug: string): College | undefined {
  return colleges.find((c) => c.slug === slug);
}

export function collegesForExam(examSlug: string): College[] {
  return colleges.filter((c) => c.programmes.some((p) => p.exams.includes(examSlug)));
}
