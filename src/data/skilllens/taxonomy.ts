/**
 * SkillLens career taxonomy: 23 industries -> specializations -> optional sub-specializations -> roles.
 * Stable ids are used by assessment profiles, the API and stored reports.
 * Helpers keep the data compact while remaining fully typed.
 */
import type { TaxonomyIndustry, TaxonomyRole, TaxonomySpec, TaxonomySub } from "./types";

type RoleTuple = [id: string, title: string, summary: string, aliases?: string[], profile?: string];
const role = ([id, title, summary, aliases, profile]: RoleTuple): TaxonomyRole => ({ id, title, summary, aliases, profile });

const spec = (
  id: string,
  title: string,
  summary: string,
  roles: RoleTuple[],
  subs?: { id: string; title: string; roles: RoleTuple[] }[],
): TaxonomySpec => ({
  id,
  title,
  summary,
  roles: roles.map(role),
  subs: subs?.map((s): TaxonomySub => ({ id: s.id, title: s.title, roles: s.roles.map(role) })),
});

const ind = (id: string, title: string, specializations: TaxonomySpec[]): TaxonomyIndustry => ({
  id,
  title,
  specializations,
});

export const careerTaxonomy: TaxonomyIndustry[] = [
  /* ------------------------------------------------ 1. Design */
  ind("design-creative", "Design, art and creative industries", [
    spec(
      "ux-ui-design",
      "UX/UI Design",
      "Designs how people interact with digital products, from research through to interface systems.",
      [
        ["ux-designer", "UX/UI Designer", "Designs user-centred digital products end to end.", ["ux designer", "ui ux designer", "product experience designer"]],
        ["product-designer", "Product Designer", "Owns the design of a product feature or surface across its lifecycle.", ["product design", "feature designer"]],
        ["service-designer", "Service Designer", "Designs end-to-end services across touchpoints, channels and teams.", ["service blueprint", "journey designer"]],
        ["design-strategist", "Design Strategist", "Connects design decisions to business and user outcomes.", ["design strategy", "strategic designer"]],
      ],
      [
        {
          id: "ux-research",
          title: "UX Research",
          roles: [
            ["ux-researcher", "UX Researcher", "Plans and runs studies that reveal user needs and behaviours.", ["user researcher", "ux research", "design researcher"]],
            ["design-analyst", "Design Analyst", "Turns research findings into insight reports and recommendations.", ["insight analyst", "research analyst design"]],
          ],
        },
        {
          id: "interaction-design",
          title: "Interaction Design",
          roles: [
            ["interaction-designer", "Interaction Designer", "Designs how interfaces respond to user actions and states.", ["ixd", "microinteractions designer"]],
            ["motion-designer", "Motion Designer", "Designs animation and transitions that guide attention.", ["motion graphics designer", "animation designer"]],
          ],
        },
        {
          id: "design-systems",
          title: "Design Systems",
          roles: [
            ["design-systems-designer", "Design Systems Designer", "Builds and maintains shared component libraries and tokens.", ["design system designer", "component library designer"]],
            ["design-technologist", "Design Technologist", "Bridges design and engineering with coded prototypes and tooling.", ["design engineer", "prototyping engineer"]],
          ],
        },
        {
          id: "ui-visual",
          title: "UI & Visual Design",
          roles: [
            ["ui-designer", "UI Designer", "Creates the visual interface layer: layout, colour, type and components.", ["ui design", "interface designer", "visual ui designer"]],
            ["web-designer", "Web Designer", "Designs marketing sites and web experiences with a front-end eye.", ["website designer", "web design"]],
            ["mobile-app-designer", "Mobile App Designer", "Specialises in iOS and Android app interfaces and patterns.", ["app designer", "ios designer", "android designer"]],
          ],
        },
      ],
    ),
    spec("visual-brand-design", "Visual & Brand Design", "Creates visual identities, illustrations and campaign artwork.", [
      ["graphic-designer", "Graphic Designer", "Produces visual assets for brands, marketing and products.", ["graphic design", "visual designer print"]],
      ["brand-designer", "Brand Designer", "Develops and evolves complete brand identity systems.", ["brand identity designer", "branding designer"]],
      ["fine-art-illustrator", "Illustrator", "Creates original artwork for editorial, product and brand use.", ["digital illustrator", "editorial illustrator"]],
      ["art-director", "Art Director", "Leads the visual direction of campaigns, films and publications.", ["creative director visual", "visual art director"]],
      ["packaging-designer", "Packaging Designer", "Designs product packaging that protects and sells.", ["package design", "packaging design"]],
      ["3d-designer", "3D Designer", "Models and renders three-dimensional visuals for products and media.", ["3d artist", "cg artist", "blender artist"]],
    ]),
    spec("creative-research-education", "Design Research & Education", "Studies design practice and teaches design craft.", [
      ["design-researcher", "Design Researcher", "Researches design history, theory and emerging practice.", ["design historian", "academic designer"]],
      ["design-educator", "Design Educator", "Teaches design principles in schools, colleges and bootcamps.", ["design lecturer", "design instructor"]],
      ["hcd-researcher", "HCD Researcher", "Applies human-centred design research methods in organisations.", ["human centred design researcher", "hcd"]],
    ]),
  ]),

  /* ------------------------------------------------ 2. Architecture */
  ind("architecture-construction", "Architecture, construction and urban planning", [
    spec("architectural-design", "Architectural Design", "Designs buildings and spaces that are safe, usable and expressive.", [
      ["architect", "Architect", "Designs buildings and oversees projects from concept to completion.", ["licensed architect", "building architect", "architectural designer"]],
      ["landscape-architect", "Landscape Architect", "Designs outdoor spaces, parks, campuses and streetscapes.", ["landscape design", "garden designer pro"]],
      ["interior-architect", "Interior Architect", "Plans interior layouts, materials and finishes for buildings.", ["interior designer architect", "space planner"]],
      ["urban-designer", "Urban Designer", "Shapes public realms, districts and city-scale experiences.", ["urban design", "city designer"]],
    ]),
    spec("sustainable-technical", "Sustainable & Technical Architecture", "Specialist design for performance, environment and delivery.", [
      ["sustainable-architect", "Sustainable Architect", "Designs low-energy, resilient buildings and certifications.", ["green architect", "passive house designer", "leed architect"]],
      ["bim-specialist", "BIM Specialist", "Manages building information models and digital delivery workflows.", ["bim coordinator", "bim manager", "revit specialist"]],
      ["heritage-conservationist", "Heritage Conservation Architect", "Restores and adapts historic buildings.", ["conservation architect", "heritage architect"]],
      ["computational-designer", "Computational Designer", "Uses scripting and generative tools for complex forms.", ["parametric designer", "grasshopper designer", "computational architect"]],
    ]),
    spec("urban-planning", "Urban Planning", "Plans land use, infrastructure and growth for cities and regions.", [
      ["urban-planner", "Urban Planner", "Develops land-use plans, policies and development regulations.", ["town planner", "city planner", "planning officer"]],
      ["transport-planner", "Transport Planner", "Plans public transport, walking and cycling networks.", ["transportation planner", "mobility planner"]],
      ["environmental-planner", "Environmental Planner", "Assesses development impact on ecosystems and communities.", ["environmental impact assessor", "eia consultant"]],
      ["gis-planner", "GIS Planner", "Uses geographic data to analyse and visualise planning decisions.", ["gis analyst planning", "spatial planner"]],
    ]),
    spec("construction-management", "Construction & Project Management", "Delivers buildings on time, on budget and to code.", [
      ["construction-manager", "Construction Manager", "Runs construction sites, schedules, subcontractors and safety.", ["site manager", "project manager construction", "site engineer manager"]],
      ["quantity-surveyor", "Quantity Surveyor", "Cost-plans projects and manages contracts and procurement.", ["qs", "cost consultant", "estimator construction"]],
      ["structural-engineer", "Structural Engineer", "Designs the load-bearing structure of buildings and bridges.", ["structural consultant", "civil structural engineer"]],
      ["site-supervisor", "Site Supervisor", "Supervises daily construction work and quality on site.", ["site foreman", "construction supervisor"]],
    ]),
  ]),

  /* ------------------------------------------------ 3. IT & software */
  ind("it-software", "IT, software and computer science", [
    spec(
      "software-engineering",
      "Software Engineering",
      "Designs, builds and maintains software systems.",
      [
        ["frontend-developer", "Frontend Developer", "Builds the parts of websites and web apps people see and use.", ["frontend", "front-end developer", "web developer", "react developer"], "frontend-developer"],
        ["backend-developer", "Backend Developer", "Builds servers, APIs and databases behind applications.", ["backend", "back-end developer", "software engineer", "api developer"], "backend-developer"],
        ["full-stack-developer", "Full-Stack Developer", "Works across frontend and backend of web applications.", ["full stack", "fullstack developer"], "full-stack-developer"],
        ["mobile-developer", "Mobile Developer", "Builds native or cross-platform iOS and Android apps.", ["android developer", "ios developer", "flutter developer", "react native developer"], "mobile-developer"],
        ["devops-engineer", "DevOps Engineer", "Automates deployment, infrastructure and reliability.", ["site reliability engineer", "sre", "platform engineer", "cloud engineer"], "devops-engineer"],
        ["qa-engineer", "QA Engineer", "Designs and runs tests that keep software reliable.", ["test engineer", "sdet", "quality assurance engineer"], "qa-engineer"],
      ],
      [
        {
          id: "web-platform",
          title: "Web Platform",
          roles: [
            ["web-performance-engineer", "Web Performance Engineer", "Optimises speed, rendering and Core Web Vitals.", ["performance engineer web", "frontend performance"]],
            ["web-accessibility-engineer", "Web Accessibility Engineer", "Builds and audits accessible web experiences.", ["a11y engineer", "accessibility developer"]],
            ["cms-developer", "CMS Developer", "Builds and customises content-managed websites.", ["wordpress developer", "drupal developer", "webflow developer"]],
          ],
        },
        {
          id: "systems-infrastructure",
          title: "Systems & Infrastructure",
          roles: [
            ["systems-programmer", "Systems Programmer", "Writes low-level software close to hardware and OS.", ["systems software engineer", "embedded c developer", "kernel developer"]],
            ["database-engineer", "Database Engineer", "Designs schemas, queries and database performance.", ["dba", "database administrator", "sql developer"]],
            ["network-engineer", "Network Engineer", "Designs and runs enterprise networks and connectivity.", ["network administrator", "network architect", "cisco engineer"]],
          ],
        },
        {
          id: "engineering-practices",
          title: "Engineering Practices",
          roles: [
            ["engineering-manager", "Engineering Manager", "Leads engineering teams, delivery and careers.", ["em", "engineering lead manager", "vp engineering"]],
            ["tech-lead", "Tech Lead", "Guides technical direction and mentors a product team.", ["technical lead", "lead engineer", "staff engineer"]],
            ["solutions-architect", "Solutions Architect", "Designs system architecture for customer problems.", ["enterprise architect", "solution architect"]],
          ],
        },
      ],
    ),
    spec("computer-science-research", "Computer Science & Research", "Advances computing theory and builds research systems.", [
      ["research-scientist", "Research Scientist (Computing)", "Publishes and prototypes advances in computing.", ["computer science researcher", "research engineer ai"]],
      ["compiler-engineer", "Compiler Engineer", "Builds tools that translate and optimise code.", ["language engineer", "llvm developer"]],
      ["security-researcher", "Security Researcher", "Finds and analyses vulnerabilities in systems and software.", ["vulnerability researcher", "appsec researcher"]],
    ]),
  ]),

  /* ------------------------------------------------ 4. AI, ML & data */
  ind("ai-data", "AI, machine learning and data", [
    spec("data-analytics", "Data Analytics", "Answers business questions with data, SQL and visualisation.", [
      ["data-analyst", "Data Analyst", "Turns data into answers for business questions.", ["business analyst data", "analytics analyst", "mis analyst"]],
      ["business-intelligence-analyst", "BI Analyst", "Builds dashboards and reporting for decision-makers.", ["bi developer", "power bi analyst", "tableau developer"]],
      ["data-engineer", "Data Engineer", "Builds pipelines that move and transform data at scale.", ["etl developer", "analytics engineer", "data pipeline engineer"]],
      ["quantitative-analyst", "Quantitative Analyst", "Models risk and returns with statistical methods.", ["quant", "quant analyst finance", "risk analyst quant"]],
    ]),
    spec("machine-learning", "Machine Learning & AI", "Builds models and AI systems that learn from data.", [
      ["data-scientist", "Data Scientist / ML Engineer", "Builds and evaluates statistical and ML models.", ["data science", "machine learning engineer", "ml engineer", "ai engineer"]],
      ["ml-engineer", "ML Engineer", "Deploys and scales machine-learning models in production.", ["machine learning engineer production", "ai infrastructure engineer"]],
      ["nlp-engineer", "NLP Engineer", "Builds language models and text-processing systems.", ["natural language processing engineer", "llm engineer", "conversational ai engineer"]],
      ["computer-vision-engineer", "Computer Vision Engineer", "Builds systems that understand images and video.", ["cv engineer", "vision ai engineer"]],
      ["ai-product-manager", "AI Product Manager", "Defines and ships AI-powered product features.", ["ml product manager", "ai pm"]],
    ]),
    spec("data-governance", "Data Governance & Ethics", "Keeps data accurate, private, fair and compliant.", [
      ["data-steward", "Data Steward", "Manages data quality, definitions and access across teams.", ["data custodian", "data quality analyst"]],
      ["ai-ethicist", "AI Ethicist", "Evaluates AI systems for bias, fairness and societal impact.", ["ai ethics researcher", "responsible ai specialist"]],
      ["privacy-engineer", "Privacy Engineer", "Builds systems that protect personal data by design.", ["data protection engineer", "privacy by design"]],
    ]),
  ]),

  /* ------------------------------------------------ 5. Cybersecurity */
  ind("cybersecurity", "Cybersecurity and networking", [
    spec("security-operations", "Security Operations", "Detects, responds to and prevents security incidents.", [
      ["security-analyst", "Security Analyst", "Monitors systems, investigates alerts and improves defences.", ["soc analyst", "cybersecurity analyst", "information security analyst"]],
      ["incident-responder", "Incident Responder", "Leads the response to active security breaches.", ["dfir analyst", "threat responder", "incident handler"]],
      ["security-engineer", "Security Engineer", "Builds secure systems, controls and detection tooling.", ["appsec engineer", "security architect engineer", "cloud security engineer"]],
      ["threat-intelligence-analyst", "Threat Intelligence Analyst", "Researches attacker behaviour to anticipate threats.", ["threat intel analyst", "cyber threat analyst"]],
    ]),
    spec("offensive-security", "Offensive Security", "Tests defences by thinking like an attacker, ethically.", [
      ["penetration-tester", "Penetration Tester", "Authorised testing that finds exploitable weaknesses.", ["pentester", "ethical hacker", "offensive security consultant"]],
      ["red-teamer", "Red Team Operator", "Simulates realistic adversary campaigns against organisations.", ["red team member", "adversary simulation"]],
      ["malware-analyst", "Malware Analyst", "Reverse-engineers malicious software to understand it.", ["reverse engineer malware", "threat researcher malware"]],
    ]),
    spec("network-infrastructure", "Network & Infrastructure Security", "Secures networks, identity and cloud platforms.", [
      ["network-security-engineer", "Network Security Engineer", "Designs and defends network architectures.", ["network defender", "firewall engineer", "nets ec engineer"]],
      ["cloud-security-engineer", "Cloud Security Engineer", "Secures AWS, Azure and GCP environments.", ["cloud sec", "aws security engineer"]],
      ["iam-specialist", "Identity & Access Management Specialist", "Designs authentication and access-control systems.", ["iam engineer", "identity engineer", "access management"]],
      ["soc-manager", "SOC Manager", "Runs security operations centres and analyst teams.", ["security operations manager", "soc lead"]],
    ]),
  ]),

  /* ------------------------------------------------ 6. Engineering */
  ind("engineering-manufacturing", "Engineering and manufacturing", [
    spec("mechanical-engineering", "Mechanical Engineering", "Designs machines, thermal systems and mechanical products.", [
      ["mechanical-engineer", "Mechanical Engineer", "Designs and analyses mechanical systems and products.", ["mech engineer", "design engineer mechanical"]],
      ["cad-designer", "CAD Designer", "Creates detailed 3D models and drawings for manufacturing.", ["cad operator", "solidworks designer", "autocad designer"]],
      ["thermal-engineer", "Thermal Engineer", "Designs heating, cooling and energy systems.", ["hvac engineer", "thermal design engineer"]],
      ["mechatronics-engineer", "Mechatronics Engineer", "Integrates mechanical, electronic and software systems.", ["embedded systems engineer mechatronics", "robotics engineer"]],
    ]),
    spec("electrical-electronics", "Electrical & Electronics", "Designs circuits, power systems and electronic products.", [
      ["electrical-engineer", "Electrical Engineer", "Designs power, lighting and electrical installations.", ["electrical design engineer", "power engineer"]],
      ["electronics-engineer", "Electronics Engineer", "Designs circuits and embedded hardware.", ["embedded engineer", "pcb designer", "vlsi engineer"]],
      ["iot-engineer", "IoT Engineer", "Builds connected devices and edge systems.", ["iot developer", "embedded iot engineer"]],
      ["renewable-energy-engineer", "Renewable Energy Engineer", "Designs solar, wind and storage systems.", ["solar engineer", "pv designer", "wind engineer"]],
    ]),
    spec("civil-industrial", "Civil & Industrial Engineering", "Builds infrastructure and optimises production systems.", [
      ["civil-engineer", "Civil Engineer", "Designs and supervises infrastructure projects.", ["site civil engineer", "structural civil engineer"]],
      ["geotechnical-engineer", "Geotechnical Engineer", "Analyses soil and foundation conditions.", ["foundation engineer", "soil engineer"]],
      ["industrial-engineer", "Industrial Engineer", "Improves efficiency of processes, plants and systems.", ["operations engineer", "process improvement engineer"]],
      ["production-engineer", "Production Engineer", "Runs and improves manufacturing lines.", ["manufacturing engineer", "shop floor engineer"]],
    ]),
    spec("quality-safety", "Quality & Safety Engineering", "Ensures products and workplaces meet standards.", [
      ["quality-engineer", "Quality Engineer", "Builds inspection, testing and quality systems.", ["qa engineer manufacturing", "quality assurance engineer"]],
      ["safety-engineer", "Safety Engineer", "Identifies and controls workplace hazards.", ["occupational safety engineer", "hse engineer"]],
      ["reliability-engineer", "Reliability Engineer", "Predicts and prevents product failures.", ["durability engineer", "failure analysis engineer"]],
    ]),
    spec("telecommunications", "Telecommunications", "Designs and runs telecom networks and services.", [
      ["telecom-engineer", "Telecom Engineer", "Designs and maintains telecom networks and systems.", ["telecommunication engineer", "telco engineer"]],
      ["network-planner", "Network Planning Engineer", "Plans coverage, capacity and frequency for telecom networks.", ["rf planner", "network dimensioning engineer"]],
      ["wireless-engineer", "Wireless Communications Engineer", "Works on 4G/5G radio access and core networks.", ["rf engineer", "5g engineer", "lte engineer"]],
      ["telecom-operations", "Telecom Operations Engineer", "Runs network operations centres and service assurance.", ["noc engineer", "telecom noc officer", "service assurance engineer"]],
    ]),
  ]),

  /* ------------------------------------------------ 7. Product, business, management */
  ind("business-management", "Product, business and management", [
    spec(
      "product-management",
      "Product Management",
      "Defines what to build, why, and how success is measured.",
      [
        ["product-manager", "Product Manager", "Defines product strategy and coordinates delivery.", ["pm", "associate product manager", "senior product manager"]],
        ["technical-product-manager", "Technical Product Manager", "Manages deeply technical products and platforms.", ["tpm product", "platform pm", "developer product manager"]],
        ["product-analyst", "Product Analyst", "Analyses usage data to guide product decisions.", ["product data analyst", "growth analyst"]],
        ["product-owner", "Product Owner", "Prioritises backlogs and translates needs for agile teams.", ["po", "scrum product owner"]],
        ["program-manager", "Program Manager", "Coordinates multiple projects and teams toward a goal.", ["project program manager", "delivery manager"]],
      ],
      [
        {
          id: "product-specialisms",
          title: "Product Specialisms",
          roles: [
            ["growth-manager", "Growth Manager", "Runs experiments that grow acquisition, activation and retention.", ["growth product manager", "growth hacker manager"]],
            ["platform-product-manager", "Platform Product Manager", "Manages internal platforms other teams build on.", ["developer platform pm", "infrastructure pm"]],
          ],
        },
      ],
    ),
    spec("business-operations", "Business & Operations", "Keeps organisations running: strategy, finance ops, people and process.", [
      ["business-analyst", "Business Analyst", "Analyses processes and requirements to improve how work gets done.", ["ba", "systems analyst", "process analyst"]],
      ["operations-manager", "Operations Manager", "Runs day-to-day operations and improves efficiency.", ["business operations manager", "ops manager"]],
      ["strategy-consultant", "Strategy Consultant", "Advises leadership on strategy, markets and operations.", ["management consultant", "strategy analyst", "consultant"]],
      ["hr-professional", "HR Professional", "Manages recruitment, employee lifecycle and culture.", ["human resources", "hr manager", "recruiter", "talent acquisition"], "hr-professional"],
      ["chief-of-staff", "Chief of Staff", "Coordinates priorities and communication for executives.", ["cos", "executive assistant strategic", "office of ceo"]],
    ]),
    spec("entrepreneurship", "Entrepreneurship & Startups", "Builds and runs new ventures from idea to scale.", [
      ["startup-founder", "Startup Founder", "Identifies problems, builds products and grows a company.", ["co-founder", "entrepreneur", "founder ceo"]],
      ["venture-associate", "Venture Capital Associate", "Evaluates startups and supports portfolio companies.", ["vc associate", "venture analyst"]],
      ["accelerator-manager", "Accelerator Manager", "Runs startup programmes and mentors founders.", ["startup program manager", "incubator manager"]],
    ]),
    spec("retail-commerce", "Retail & E-commerce", "Runs retail stores and online commerce operations.", [
      ["ecommerce-manager", "E-commerce Manager", "Runs online storefronts, merchandising and digital sales.", ["online store manager", "ecommerce operations manager"]],
      ["merchandising-manager", "Merchandising Manager", "Plans assortments, pricing and promotions for retail.", ["category merchandiser", "retail merchandiser"]],
      ["category-manager", "Category Manager", "Owns a product category's sales, margin and supplier terms.", ["category buying manager", "range manager retail"]],
      ["customer-experience-lead", "Customer Experience Lead", "Designs service journeys and resolves customer issues at scale.", ["cx manager", "customer success retail", "omnichannel manager"]],
    ]),
    spec("real-estate", "Real Estate & Property", "Develops, manages and values property assets.", [
      ["real-estate-agent", "Real Estate Agent / Broker", "Advises buyers and sellers on property transactions.", ["property dealer", "real estate broker", "realtor"]],
      ["property-manager", "Property Manager", "Manages buildings, tenants and facility operations.", ["facility manager property", "residential property manager"]],
      ["valuation-surveyor", "Valuation & Surveyor", "Assesses property value and condition for transactions and disputes.", ["property valuer", "land surveyor", "valuation officer"]],
      ["property-developer", "Property Developer", "Plans and executes real estate development projects.", ["real estate developer", "project developer property"]],
    ]),
  ]),

  /* ------------------------------------------------ 8. Finance */
  ind("finance-economics", "Finance, banking and economics", [
    spec("financial-analysis", "Financial Analysis & Investment", "Analyses financial data to guide investment and business decisions.", [
      ["financial-analyst", "Financial Analyst", "Builds models, prepares reports and supports decisions.", ["finance analyst", "investment analyst", "equity research analyst"]],
      ["investment-banker", "Investment Banker", "Advises on mergers, acquisitions and capital raising.", ["ib analyst", "m&a advisor", "corporate finance advisor"]],
      ["portfolio-manager", "Portfolio Manager", "Manages investment portfolios for clients or funds.", ["fund manager", "asset manager", "pm investments"]],
      ["risk-manager", "Risk Manager", "Identifies and manages financial and operational risk.", ["market risk analyst", "credit risk manager", "erm analyst"]],
    ]),
    spec("banking-operations", "Banking & Operations", "Runs banking products, payments and branch operations.", [
      ["bank-manager", "Bank Manager", "Runs a branch or banking unit and its team.", ["branch manager", "relationship manager bank"]],
      ["credit-analyst", "Credit Analyst", "Assesses loan and credit applications.", ["credit officer", "underwriter", "loan analyst"]],
      ["payments-analyst", "Payments Analyst", "Analyses payment flows, fraud and settlement systems.", ["payments specialist", "settlement analyst"]],
      ["treasury-analyst", "Treasury Analyst", "Manages cash, liquidity and funding for organisations.", ["cash manager", "liquidity analyst"]],
    ]),
    spec("accounting-audit", "Accounting, Audit & Tax", "Keeps financial records accurate, compliant and optimised.", [
      ["accountant", "Accountant", "Maintains books, prepares statements and files returns.", ["chartered accountant", "ca", "management accountant", "staff accountant"]],
      ["auditor", "Auditor", "Independently verifies financial statements and controls.", ["internal auditor", "statutory auditor", "external auditor"]],
      ["tax-advisor", "Tax Advisor", "Advises on tax planning and compliance.", ["tax consultant", "ca tax advisor", "transfer pricing analyst"]],
      ["forensic-accountant", "Forensic Accountant", "Investigates financial fraud and disputes.", ["fraud examiner", "forensic auditor"]],
    ]),
    spec("economics-research", "Economics & Research", "Studies markets, policy and economic behaviour.", [
      ["economist", "Economist", "Researches economic trends and policy impacts.", ["applied economist", "economic researcher"]],
      ["economic-analyst", "Economic Analyst", "Turns economic data into forecasts and reports.", ["macro analyst", "economic researcher analyst"]],
      ["actuary", "Actuary", "Quantifies risk for insurance and pension products.", ["actuarial analyst", "insurance actuary"]],
    ]),
    spec("insurance-wealth", "Insurance, Planning & Wealth", "Advises individuals and businesses on protection and wealth.", [
      ["financial-planner", "Financial Planner", "Builds financial plans covering goals, insurance and investments.", ["certified financial planner", "cfp", "money coach"]],
      ["wealth-manager", "Wealth Manager", "Manages investments and estates for high-net-worth clients.", ["private banker", "portfolio advisor wealth", "relationship manager hni"]],
      ["insurance-advisor", "Insurance Advisor", "Advises on life, health and general insurance products.", ["insurance agent advisor", "irda licensed advisor"]],
      ["fintech-analyst", "Fintech Analyst", "Analyses digital payments, lending and banking technology.", ["digital banking analyst", "payments product analyst"]],
    ]),
  ]),

  /* ------------------------------------------------ 9. Marketing */
  ind("marketing-communications", "Marketing, advertising and communications", [
    spec("digital-performance", "Digital & Performance Marketing", "Acquires customers through online channels and paid media.", [
      ["digital-marketer", "Digital Marketer", "Runs online campaigns across search, social and email.", ["digital marketing", "performance marketer", "seo specialist", "growth marketer"]],
      ["performance-marketer", "Performance Marketer", "Optimises paid campaigns for measurable ROI.", ["ppc specialist", "paid media manager", "sem specialist"]],
      ["seo-specialist", "SEO Specialist", "Improves organic search visibility through content and technical SEO.", ["seo analyst", "search engine optimizer", "organic growth"]],
      ["marketing-analyst", "Marketing Analyst", "Measures campaign performance and attribution.", ["marketing data analyst", "attribution analyst"]],
    ]),
    spec("brand-content", "Brand, Content & Creative Marketing", "Builds brand voice and content that audiences value.", [
      ["content-marketer", "Content Marketer", "Plans and writes content that attracts and retains customers.", ["content strategist", "editorial marketer"]],
      ["social-media-manager", "Social Media Manager", "Runs brand presence and communities on social platforms.", ["smm", "community manager", "social media executive"]],
      ["brand-manager", "Brand Manager", "Owns a brand's positioning, campaigns and P&L.", ["product brand manager", "marketing brand lead"]],
      ["creative-copywriter", "Copywriter", "Writes persuasive copy for ads, web and campaigns.", ["ad copywriter", "content writer ads", "creative copywriter"]],
    ]),
    spec("marketing-research", "Marketing Research & Strategy", "Studies markets and customers to guide marketing.", [
      ["market-researcher", "Market Researcher", "Designs studies that reveal customer needs and markets.", ["consumer insights analyst", "market insights"]],
      ["marketing-strategist", "Marketing Strategist", "Builds go-to-market and campaign strategies.", ["gtm strategist", "marketing planner"]],
      ["pr-specialist", "PR Specialist", "Manages media relations and public perception.", ["public relations", "communications specialist", "media relations"]],
    ]),
  ]),

  /* ------------------------------------------------ 10. Media & entertainment */
  ind("media-entertainment", "Media, film, animation and entertainment", [
    spec("film-video", "Film & Video Production", "Creates films, shows, ads and video content.", [
      ["filmmaker", "Filmmaker", "Directs or produces films and video projects end to end.", ["director", "producer film", "filmmaker documentary"]],
      ["video-editor", "Video Editor", "Cuts and finishes footage for film, ads and online video.", ["editor", "post production editor", "premiere editor"]],
      ["cinematographer", "Cinematographer", "Designs the visual look through camera and lighting.", ["director of photography", "dop", "camera operator lead"]],
      ["sound-designer", "Sound Designer", "Creates and mixes audio for film, games and media.", ["sound editor", "foley artist", "mix engineer"]],
    ]),
    spec("animation-vfx", "Animation & VFX", "Builds animated worlds and visual effects.", [
      ["animator", "Animator", "Creates character and object animation for film and games.", ["2d animator", "3d animator", "character animator"]],
      ["vfx-artist", "VFX Artist", "Creates digital effects that integrate with live action.", ["visual effects artist", "compositor", "cg artist vfx"]],
      ["technical-director", "Technical Director", "Leads pipelines and solves production technical problems.", ["td animation", "pipeline technical director"]],
      ["motion-graphics-artist", "Motion Graphics Artist", "Designs animated graphics for broadcast and digital.", ["motion designer broadcast", "mograph artist"]],
    ]),
    spec("media-journalism", "Media, Journalism & Publishing", "Reports news, publishes content and runs media platforms.", [
      ["journalist", "Journalist", "Researches and reports news across beats and formats.", ["reporter", "correspondent", "news journalist"]],
      ["editor", "Editor", "Shapes and quality-controls published content.", ["copy editor", "managing editor", "content editor"]],
      ["podcast-producer", "Podcast Producer", "Plans, records and edits podcast shows.", ["podcast host producer", "audio producer podcast"]],
      ["broadcast-presenter", "Broadcast Presenter", "Presents news, shows and programmes on air.", ["news anchor", "tv presenter", "radio jockey"]],
      ["game-designer", "Game Designer", "Designs gameplay, systems and player experiences.", ["video game designer", "gameplay designer", "level designer"]],
    ]),
  ]),

  /* ------------------------------------------------ 11. Healthcare */
  ind("healthcare-life-sciences", "Healthcare, medicine and life sciences", [
    spec("clinical-medicine", "Clinical Medicine", "Diagnoses and treats patients across specialities.", [
      ["doctor", "Doctor / Physician", "Diagnoses and treats patients in clinics and hospitals.", ["physician", "mbbs doctor", "medical officer", "general physician"], "doctor"],
      ["nurse", "Nurse", "Provides patient care, monitoring and treatment support.", ["registered nurse", "staff nurse", "nursing officer"], "nurse"],
      ["pharmacist", "Pharmacist", "Dispenses medicines and advises on safe medication use.", ["hospital pharmacist", "clinical pharmacist"], "pharmacist"],
      ["physiotherapist", "Physiotherapist", "Restores movement and function through rehabilitation.", ["physio", "rehabilitation therapist", "physical therapist"], "physiotherapist"],
    ]),
    spec(
      "medical-specialities",
      "Medical Specialities",
      "Advanced clinical practice in focused areas.",
      [],
      [
        {
          id: "surgical",
          title: "Surgical Specialities",
          roles: [
            ["surgeon", "Surgeon", "Performs operative procedures across surgical fields.", ["orthopedic surgeon", "general surgeon", "neurosurgeon", "cardiac surgeon"]],
            ["anesthesiologist", "Anesthesiologist", "Manages pain and vital functions during surgery.", ["anaesthetist", "anesthesia specialist"]],
          ],
        },
        {
          id: "diagnostics",
          title: "Diagnostics & Speciality Care",
          roles: [
            ["radiologist", "Radiologist", "Interprets medical images to diagnose disease.", ["diagnostic radiologist", "imaging specialist"]],
            ["pathologist", "Pathologist", "Diagnoses disease through laboratory and tissue analysis.", ["clinical pathologist", "histopathologist"]],
            ["psychiatrist", "Psychiatrist", "Treats mental illness with medical and therapeutic care.", ["mental health psychiatrist", "child psychiatrist"]],
            ["dermatologist", "Dermatologist", "Diagnoses and treats skin, hair and nail conditions.", ["skin specialist", "cosmetic dermatologist"]],
            ["pediatrician", "Pediatrician", "Provides medical care for infants, children and adolescents.", ["child specialist", "neonatologist"]],
          ],
        },
      ],
    ),
    spec("allied-health", "Allied Health & Care", "Supports diagnosis, treatment and daily living.", [
      ["occupational-therapist", "Occupational Therapist", "Helps people regain independence in daily activities.", ["ot", "rehab occupational therapist"]],
      ["dietitian", "Dietitian / Nutritionist", "Plans nutrition for health conditions and performance.", ["clinical dietitian", "nutrition consultant"]],
      ["paramedic-emt", "Paramedic / EMT", "Delivers emergency pre-hospital care.", ["emergency medical technician", "ambulance paramedic"]],
      ["lab-technician", "Medical Lab Technician", "Runs diagnostic tests in pathology laboratories.", ["mlt", "pathology technician", "lab technologist"]],
      ["public-health-worker", "Public Health Worker", "Promotes community health through programmes and policy.", ["health worker", "community health officer", "mph professional"]],
    ]),
    spec("life-sciences", "Life Sciences & Research", "Researches diseases, drugs and biological systems.", [
      ["biotech-researcher", "Biotech Researcher", "Conducts laboratory research in biotechnology.", ["research scientist biotech", "lab researcher"]],
      ["clinical-researcher", "Clinical Researcher", "Designs and runs clinical trials.", ["clinical trial manager", "crc", "research associate clinical"]],
      ["pharmaceutical-scientist", "Pharmaceutical Scientist", "Develops and tests drug formulations.", ["drug discovery scientist", "formulation scientist"]],
      ["epidemiologist", "Epidemiologist", "Studies disease patterns to guide public health action.", ["disease epidemiologist", "field epidemiologist"]],
    ]),
  ]),

  /* ------------------------------------------------ 12. Psychology */
  ind("psychology-mental-health", "Psychology and mental health", [
    spec("clinical-psychology", "Clinical & Counselling Psychology", "Assesses and treats mental health concerns.", [
      ["clinical-psychologist", "Clinical Psychologist", "Diagnoses and treats mental health disorders.", ["counselling psychologist", "therapist psychologist", "clinical therapist"]],
      ["counsellor", "Counsellor", "Provides talking therapy for personal and relationship issues.", ["therapist", "mental health counsellor", "psychotherapist"]],
      ["crisis-counsellor", "Crisis Counsellor", "Supports people through acute emotional crises.", ["helpline counsellor", "crisis intervention specialist"]],
      ["school-counsellor", "School Counsellor", "Supports student wellbeing in educational settings.", ["college counsellor", "guidance counsellor"]],
    ]),
    spec("applied-psychology", "Applied Psychology", "Applies psychological science to work, organisations and products.", [
      ["organisational-psychologist", "Organisational Psychologist", "Improves workplace wellbeing, selection and culture.", ["industrial psychologist", "work psychologist", "hr psychologist"]],
      ["ux-researcher-psych", "UX Research Psychologist", "Brings psychological methods to product research.", ["human factors psychologist", "design psychologist"]],
      ["forensic-psychologist", "Forensic Psychologist", "Assesses offenders and supports legal proceedings.", ["criminal psychologist", "legal psychologist"]],
      ["sports-psychologist", "Sports Psychologist", "Builds mental performance for athletes and teams.", ["performance psychologist", "athlete psychologist"]],
    ]),
    spec("psychology-research", "Psychology Research & Academia", "Studies mind and behaviour through research and teaching.", [
      ["research-psychologist", "Research Psychologist", "Designs and runs studies on cognition, emotion and behaviour.", ["experimental psychologist", "cognitive psychologist"]],
      ["neuropsychologist", "Neuropsychologist", "Links brain function to behaviour and assessment.", ["clinical neuropsychologist", "brain behaviour specialist"]],
      ["psychology-lecturer", "Psychology Lecturer", "Teaches psychology in colleges and universities.", ["assistant professor psychology", "psychology faculty"]],
    ]),
  ]),

  /* ------------------------------------------------ 13. Education */
  ind("education-research", "Education, teaching and research", [
    spec("school-teaching", "School Teaching", "Teaches school subjects and supports student development.", [
      ["school-teacher", "School Teacher", "Plans and delivers lessons across a school curriculum.", ["teacher", "primary teacher", "secondary teacher", "subject teacher"]],
      ["special-education-teacher", "Special Education Teacher", "Teaches learners with diverse needs.", ["sped teacher", "inclusive education teacher"]],
      ["english-teacher", "English Teacher", "Specialises in language, literature and communication skills.", ["elt teacher", "english language teacher"]],
    ]),
    spec("higher-education", "Higher Education & Academia", "Teaches and researches at colleges and universities.", [
      ["professor", "Professor / Faculty", "Teaches, supervises research and publishes in a discipline.", ["assistant professor", "associate professor", "faculty", "lecturer"]],
      ["research-scholar", "Research Scholar", "Pursues doctoral or postdoctoral research.", ["phd scholar", "postdoc", "research fellow"]],
      ["academic-administrator", "Academic Administrator", "Manages programmes, departments and institutions.", ["dean", "hod", "principal college", "registrar"]],
    ]),
    spec("education-technology", "Education Technology & Training", "Designs learning experiences and edtech products.", [
      ["instructional-designer", "Instructional Designer", "Designs courses and learning experiences for education and corporate training.", ["ids", "learning designer", "curriculum designer"]],
      ["elearning-developer", "eLearning Developer", "Builds online courses and learning platforms.", ["lms developer", "course developer", "articulate developer"]],
      ["edtech-product-manager", "EdTech Product Manager", "Manages products that support teaching and learning.", ["education product manager", "learning product manager"]],
      ["corporate-trainer", "Corporate Trainer", "Delivers skills training to employees and teams.", ["training specialist", "l&d specialist", "corporate trainer"]],
    ]),
  ]),

  /* ------------------------------------------------ 14. Law & public admin */
  ind("law-public-admin", "Law, legal services and public administration", [
    spec("legal-practice", "Legal Practice", "Advises on law, drafts documents and represents clients.", [
      ["lawyer", "Lawyer / Advocate", "Advises clients and represents them in legal matters.", ["advocate", "attorney", "legal practitioner"]],
      ["corporate-lawyer", "Corporate Lawyer", "Handles company law, contracts and transactions.", ["company secretary lawyer", "corporate counsel", "m&a lawyer"]],
      ["litigation-lawyer", "Litigation Lawyer", "Argues cases in court for clients.", ["trial lawyer", "litigator", "court advocate"]],
      ["legal-advisor", "Legal Advisor", "Provides ongoing legal guidance to organisations.", ["in-house counsel", "legal consultant", "compliance lawyer"]],
    ]),
    spec("paralegal-compliance", "Paralegal & Compliance", "Supports legal work and ensures regulatory adherence.", [
      ["paralegal", "Paralegal", "Assists lawyers with research, drafting and case management.", ["legal assistant", "junior advocate", "legal executive"]],
      ["compliance-officer", "Compliance Officer", "Ensures organisations follow laws and internal policies.", ["aml officer", "regulatory compliance", "governance officer"]],
      ["notary", "Notary Public", "Certifies documents and administers oaths.", ["notary advocate", "gazetted notary"]],
    ]),
    spec("public-administration", "Public Administration", "Runs government programmes and public services.", [
      ["civil-servant", "Civil Servant", "Implements government policy and delivers public services.", ["ias officer", "ips officer", "government officer", "bureaucrat"]],
      ["policy-analyst", "Policy Analyst", "Researches and drafts policy for government and think tanks.", ["public policy analyst", "government analyst"]],
      ["diplomat", "Diplomat", "Represents the country in international relations.", ["foreign service officer", "ifs officer", "ambassador"]],
      ["municipal-officer", "Municipal Officer", "Manages city-level services and administration.", ["municipal commissioner", "nagarpalika officer", "local government officer"]],
    ]),
  ]),

  /* ------------------------------------------------ 15. Science & math */
  ind("science-mathematics", "Science, mathematics and research", [
    spec("physical-sciences", "Physical Sciences", "Studies matter, energy and the physical universe.", [
      ["physicist", "Physicist", "Researches fundamental laws of matter and energy.", ["research physicist", "applied physicist"]],
      ["chemist", "Chemist", "Studies substances and their reactions for research or industry.", ["research chemist", "analytical chemist"]],
      ["astronomer", "Astronomer", "Studies celestial objects using observation and modelling.", ["astrophysicist", "space scientist"]],
      ["materials-scientist", "Materials Scientist", "Develops and tests new materials.", ["materials engineer scientist", "metallurgist"]],
    ]),
    spec("life-science-research", "Life Science Research", "Studies living systems from molecules to ecosystems.", [
      ["biologist", "Biologist", "Researches organisms, ecosystems and biological processes.", ["research biologist", "marine biologist", "wildlife biologist"]],
      ["geneticist", "Geneticist", "Studies genes, heredity and genomic variation.", ["molecular geneticist", "genomics researcher"]],
      ["microbiologist", "Microbiologist", "Studies microorganisms and their roles.", ["clinical microbiologist", "industrial microbiologist"]],
    ]),
    spec("mathematics-statistics", "Mathematics & Statistics", "Develops mathematical methods and analyses data.", [
      ["mathematician", "Mathematician", "Proves theorems and advances mathematical theory.", ["research mathematician", "applied mathematician"]],
      ["statistician", "Statistician", "Designs analyses and interprets data for research and industry.", ["biostatistician", "applied statistician"]],
      ["actuarial-scientist", "Actuarial Scientist", "Models financial and demographic risk.", ["actuarial researcher", "risk modeller"]],
      ["operations-researcher", "Operations Researcher", "Optimises decisions using mathematical models.", ["or analyst", "optimisation scientist"]],
    ]),
    spec("environmental-science", "Environmental Science", "Studies and protects natural systems.", [
      ["environmental-scientist", "Environmental Scientist", "Assesses environmental quality and impacts.", ["ecologist", "environmental researcher"]],
      ["climate-science-researcher", "Climate Scientist", "Models climate systems and impacts.", ["climate researcher", "atmospheric scientist"]],
      ["conservation-biologist", "Conservation Biologist", "Protects species and habitats through science.", ["wildlife conservation scientist", "restoration ecologist"]],
    ]),
  ]),

  /* ------------------------------------------------ 16. Hospitality */
  ind("hospitality-tourism", "Hospitality, tourism and aviation", [
    spec("hospitality-operations", "Hospitality Operations", "Runs hotels, restaurants and guest services.", [
      ["hotel-manager", "Hotel Manager", "Runs hotel operations, teams and guest experience.", ["general manager hotel", "front office manager", "hospitality manager"]],
      ["restaurant-manager", "Restaurant Manager", "Runs food service operations and teams.", ["food and beverage manager", "outlet manager", "restaurant owner manager"]],
      ["chef", "Chef", "Plans menus and leads kitchen production.", ["head chef", "executive chef", "sous chef lead"]],
      ["event-manager", "Event Manager", "Plans and delivers events, weddings and conferences.", ["event planner", "wedding planner", "conference manager"]],
    ]),
    spec("tourism-travel", "Tourism & Travel", "Designs and delivers travel experiences.", [
      ["tour-manager", "Tour Manager", "Leads guided tours and travel groups.", ["travel guide", "tour escort", "tour leader"]],
      ["travel-consultant", "Travel Consultant", "Plans itineraries, bookings and corporate travel.", ["travel agent", "corporate travel consultant"]],
      ["destination-manager", "Destination Manager", "Develops tourism for a city, region or site.", ["tourism officer", "destination marketing manager"]],
      ["homestay-host", "Homestay & Experience Host", "Hosts travellers and runs local experiences.", ["experience host", "airbnb host pro"]],
    ]),
    spec("aviation", "Aviation", "Operates and supports air travel.", [
      ["pilot", "Pilot", "Flies aircraft for airlines, charter and cargo.", ["commercial pilot", "captain pilot", "first officer", "cpl holder"]],
      ["cabin-crew", "Cabin Crew", "Ensures passenger safety and service on flights.", ["flight attendant", "air hostess", "cabin crew member"]],
      ["air-traffic-controller", "Air Traffic Controller", "Directs aircraft safely through airspace.", ["atc officer", "tower controller"]],
      ["aviation-engineer", "Aviation Engineer", "Maintains and inspects aircraft systems.", ["aircraft maintenance engineer", "ame", "avionics technician"]],
      ["ground-staff", "Aviation Ground Staff", "Handles check-in, ramp and turnaround operations.", ["airport ground staff", "ramp agent", "check in agent"]],
      ["aerospace-engineer", "Aerospace Engineer", "Designs aircraft, spacecraft and propulsion systems.", ["spacecraft engineer", "aeronautical engineer", "isro engineer"]],
      ["airport-manager", "Airport Manager", "Runs airport operations, concessions and safety systems.", ["airport operations manager", "aai manager"]],
    ]),
    spec("culinary-arts", "Culinary Arts & Food Science", "Cooks, bakes and develops food products professionally.", [
      ["pastry-chef", "Pastry Chef", "Specialises in desserts, baking and confectionery.", ["patisserie chef", "bakery chef", "chocolate pastry chef"]],
      ["bakery-professional", "Bakery Professional", "Runs bakery production and bread/pastry operations.", ["baker", "bakery manager", "bread baker"]],
      ["food-scientist", "Food Scientist", "Develops food products, nutrition and safety.", ["food technologist", "nutrition scientist food", "fssai consultant"]],
      ["food-stylist", "Food Stylist", "Styles food for photography, film and advertising.", ["food photographer stylist", "culinary stylist"]],
      ["restaurant-owner", "Restaurant Owner / F&B Entrepreneur", "Owns and runs a restaurant or food business.", ["restaurant entrepreneur", "cloud kitchen owner", "cafe owner"]],
    ]),
    spec("events-live", "Events & Live Entertainment", "Produces concerts, exhibitions and live experiences.", [
      ["event-planner", "Event Planner", "Plans corporate events, weddings and conferences end to end.", ["event coordinator", "wedding planner pro", "conference organiser"]],
      ["stage-manager", "Stage Manager", "Runs live show logistics, cues and crew.", ["production stage manager", "live event stage manager"]],
      ["concert-producer", "Concert / Live Production Manager", "Produces concerts and live shows commercially.", ["live event producer", "tour manager production"]],
      ["exhibition-designer", "Exhibition Designer", "Designs exhibitions, pavilions and experience spaces.", ["expo designer", "museum exhibition designer", "experiential designer"]],
      ["talent-manager", "Talent / Artist Manager", "Manages artists' careers, bookings and contracts.", ["artist manager", "celebrity manager", "talent agent"]],
    ]),
  ]),

  /* ------------------------------------------------ 17. Fashion & lifestyle */
  ind("fashion-lifestyle", "Fashion, beauty and lifestyle", [
    spec("fashion-design", "Fashion Design", "Designs clothing, accessories and collections.", [
      ["fashion-designer", "Fashion Designer", "Designs garments and collections for brands.", ["apparel designer", "couturier", "fashion stylist designer"]],
      ["textile-designer", "Textile Designer", "Designs fabrics, prints and surface patterns.", ["surface designer", "print designer textile"]],
      ["fashion-merchandiser", "Fashion Merchandiser", "Plans assortments, buys and prices collections.", ["merchandiser apparel", "buyer fashion"]],
      ["costume-designer", "Costume Designer", "Designs wardrobe for film, theatre and events.", ["wardrobe designer", "film costume designer"]],
    ]),
    spec("beauty-personal-care", "Beauty & Personal Care", "Develops and delivers beauty products and services.", [
      ["beauty-therapist", "Beauty Therapist", "Provides skincare, hair and salon treatments.", ["esthetician", "salon therapist", "beautician"]],
      ["cosmetic-scientist", "Cosmetic Scientist", "Formulates skincare, makeup and personal care products.", ["cosmetic chemist", "formulation scientist beauty"]],
      ["makeup-artist", "Makeup Artist", "Creates looks for events, shoots and performances.", ["mua", "bridal makeup artist", "theatrical makeup artist"]],
      ["hair-stylist", "Hair Stylist", "Cuts, colours and styles hair professionally.", ["hairstylist", "salon colourist", "barber"]],
    ]),
    spec("lifestyle-branding", "Lifestyle & Personal Branding", "Builds personal and lifestyle brands.", [
      ["lifestyle-influencer", "Lifestyle Influencer", "Builds an audience and monetises lifestyle content.", ["content creator", "personal brand influencer"]],
      ["interior-stylist", "Interior Stylist", "Styles homes, sets and spaces for shoots and clients.", ["home stylist", "set stylist"]],
      ["image-consultant", "Image Consultant", "Advises on personal style and presentation.", ["style consultant", "personal stylist"]],
    ]),
  ]),

  /* ------------------------------------------------ 18. Agriculture & environment */
  ind("agriculture-environment", "Agriculture and environmental sciences", [
    spec("crop-agriculture", "Crop & Farm Agriculture", "Grows food and fibre sustainably.", [
      ["agronomist", "Agronomist", "Optimises crop production through soil, seed and practice.", ["crop scientist", "farm agronomist"]],
      ["farm-manager", "Farm Manager", "Runs farm operations, labour and finances.", ["farm operator", "agricultural manager"]],
      ["horticulturist", "Horticulturist", "Grows fruits, vegetables, flowers and nurseries.", ["nursery manager", "floriculturist"]],
      ["agri-technician", "Agriculture Technician", "Supports farm operations with equipment and practices.", ["farm technician", "field officer agriculture"]],
    ]),
    spec("animal-sciences", "Animal & Veterinary Sciences", "Cares for animals and livestock systems.", [
      ["veterinarian", "Veterinarian", "Diagnoses and treats animal disease and injury.", ["vet", "animal doctor", "veterinary surgeon"]],
      ["livestock-specialist", "Livestock Specialist", "Manages breeding, nutrition and health of livestock.", ["animal husbandry specialist", "dairy consultant"]],
      ["animal-breeder", "Animal Breeder", "Improves livestock genetics and breeding programmes.", ["breeding specialist", "embryologist animal"]],
      ["aquaculture-specialist", "Aquaculture Specialist", "Farms fish and aquatic organisms.", ["fish farmer scientist", "shrimp farmer"]],
      ["veterinary-nurse", "Veterinary Nurse / Paraveterinary", "Assists vets in clinical care and animal nursing.", ["animal nurse", "veterinary technician", "para vet"]],
      ["animal-behaviourist", "Animal Behaviourist", "Studies and modifies animal behaviour for welfare and work.", ["dog behaviourist", "animal ethologist"]],
    ]),
    spec("animal-welfare-care", "Pets, Animal Care & Welfare", "Cares for companion animals and supports animal welfare.", [
      ["pet-groomer", "Pet Groomer", "Grooms, bathes and cares for pets professionally.", ["dog groomer", "pet stylist", "canine groomer"]],
      ["animal-trainer", "Animal Trainer", "Trains pets and working animals for obedience and tasks.", ["dog trainer", "animal behaviour trainer"]],
      ["shelter-manager", "Animal Shelter Manager", "Runs shelters, adoption programmes and rescue operations.", ["animal rescue coordinator", "pound manager", "stray care manager"]],
      ["wildlife-rehabilitator", "Wildlife Rehabilitator", "Cares for injured wildlife for release.", ["wildlife rescue volunteer pro", "animal rehabilitator"]],
      ["pet-sitter-daycare", "Pet Sitter / Daycare Operator", "Provides boarding, daycare and pet sitting services.", ["pet boarding operator", "dog daycare owner", "pet care provider"]],
    ]),
    spec("environment-sustainability", "Environment & Sustainability", "Protects ecosystems and builds sustainable systems.", [
      ["environmental-engineer", "Environmental Engineer", "Designs systems for pollution control and waste.", ["pollution control engineer", "waste management engineer"]],
      ["sustainability-consultant", "Sustainability Consultant", "Advises organisations on ESG and sustainability.", ["esg consultant", "csr consultant", "sustainability analyst"]],
      ["forestry-officer", "Forestry Officer", "Manages forests, conservation and timber resources.", ["forest ranger officer", "silviculturist"]],
      ["water-specialist", "Water Specialist", "Manages water resources, treatment and conservation.", ["water resource engineer", "hydrologist"]],
      ["marine-conservationist", "Marine Conservationist", "Protects oceans, reefs and marine biodiversity.", ["coral reef researcher", "marine biologist conservation"]],
      ["wildlife-conservationist", "Wildlife Conservationist", "Protects endangered species and habitats.", ["wildlife biologist", "conservation officer wildlife"]],
    ]),
  ]),

  /* ------------------------------------------------ 19. Sports & fitness */
  ind("sports-fitness", "Sports, fitness and sports management", [
    spec("athletic-performance", "Athletic Performance", "Trains and prepares athletes and active people.", [
      ["fitness-trainer", "Fitness Trainer", "Designs exercise programmes and coaches clients.", ["personal trainer", "gym trainer", "fitness coach"]],
      ["strength-coach", "Strength & Conditioning Coach", "Builds strength, power and athletic conditioning.", ["s&c coach", "performance coach gym"]],
      ["sports-coach", "Sports Coach", "Trains teams and athletes in a sport.", ["cricket coach", "football coach", "athletics coach"]],
      ["yoga-instructor", "Yoga Instructor", "Teaches yoga practice and wellness.", ["yoga teacher", "meditation instructor"]],
    ]),
    spec("sports-medicine", "Sports Medicine & Therapy", "Keeps athletes healthy and supports recovery.", [
      ["sports-physiotherapist", "Sports Physiotherapist", "Treats sports injuries and supports return to play.", ["sports physio", "athletic therapist"]],
      ["sports-nutritionist", "Sports Nutritionist", "Plans nutrition for performance and recovery.", ["sports dietitian", "performance nutritionist"]],
      ["athletic-trainer", "Athletic Trainer", "Provides sideline care and injury prevention.", ["sports therapist", "team physician assistant"]],
    ]),
    spec("sports-management", "Sports Management & Events", "Runs sports organisations, events and careers.", [
      ["sports-manager", "Sports Manager", "Manages teams, leagues or sports organisations.", ["team manager", "club manager", "sports director"]],
      ["sports-marketer", "Sports Marketer", "Promotes teams, leagues and sporting events.", ["sports marketing manager", "endorsement manager"]],
      ["event-operations", "Sports Event Operations", "Runs venues, logistics and broadcasting for events.", ["sports operations manager", "tournament director"]],
      ["esports-org-manager", "Esports Manager", "Manages teams, events and careers in competitive gaming.", ["gaming coach manager", "esports team manager"]],
    ]),
  ]),

  /* ------------------------------------------------ 20. Logistics */
  ind("logistics-transport", "Logistics, supply chain and transportation", [
    spec("supply-chain", "Supply Chain Management", "Plans and controls the flow of goods and materials.", [
      ["supply-chain-manager", "Supply Chain Manager", "Plans sourcing, inventory and distribution.", ["scm manager", "supply manager", "logistics manager"]],
      ["procurement-specialist", "Procurement Specialist", "Sources and buys goods and services.", ["buyer", "procurement officer", "category manager"]],
      ["inventory-controller", "Inventory Controller", "Manages stock levels, warehouses and fulfilment.", ["stock controller", "warehouse manager", "inventory analyst"]],
      ["demand-planner", "Demand Planner", "Forecasts demand and plans supply accordingly.", ["supply planner", "forecasting analyst"]],
    ]),
    spec("transport-operations", "Transport & Fleet Operations", "Moves people and goods safely and efficiently.", [
      ["fleet-manager", "Fleet Manager", "Manages vehicles, drivers and transport operations.", ["transport manager", "fleet operations manager"]],
      ["dispatch-coordinator", "Dispatch Coordinator", "Assigns and tracks drivers and shipments.", ["logistics coordinator", "transport dispatcher"]],
      ["rail-operations", "Rail Operations Manager", "Runs rail services, safety and scheduling.", ["railway operations", "train operations manager"]],
      ["maritime-officer", "Maritime Officer", "Manages shipping operations and vessel safety.", ["deck officer", "shipping manager", "port operations"]],
    ]),
    spec("warehouse-automation", "Warehouse & Automation", "Runs fulfilment centres and automated logistics.", [
      ["warehouse-supervisor", "Warehouse Supervisor", "Supervises picking, packing and safety on the floor.", ["warehouse lead", "distribution supervisor"]],
      ["logistics-analyst", "Logistics Analyst", "Analyses routes, costs and service levels.", ["transport analyst", "supply chain analyst"]],
      ["automation-technician", "Automation Technician", "Maintains conveyors, sorters and warehouse robots.", ["amr technician", "warehouse automation engineer"]],
    ]),
    spec("maritime-shipping", "Maritime & Shipping", "Operates ships, ports and maritime commerce.", [
      ["merchant-navy-officer", "Merchant Navy Officer", "Serves as a deck officer on merchant vessels after Indira Gandhi Maritime University / examinations.", ["deck officer", "junior officer merchant navy", "gmdss officer"]],
      ["marine-engineer", "Marine Engineer", "Operates and maintains ship propulsion and auxiliary systems.", ["ship engineer", "marine technical officer"]],
      ["port-operations", "Port Operations Officer", "Manages cargo handling, terminals and port logistics.", ["port planner", "terminal operations officer", "port logistics manager"]],
      ["naval-architect", "Naval Architect", "Designs ships, offshore structures and marine vessels.", ["ship designer", "marine structural engineer"]],
      ["maritime-logistics", "Maritime Logistics Coordinator", "Plans sea freight, containers and shipping documentation.", ["shipping coordinator", "freight forwarding maritime", "bill of lading officer"]],
    ]),
  ]),

  /* ------------------------------------------------ 21. Entrepreneurship */
  ind("entrepreneurship-independent", "Entrepreneurship and independent professions", [
    spec("freelance-creative", "Freelance Creative & Tech", "Independent professionals selling services directly.", [
      ["freelance-developer", "Freelance Developer", "Builds software for clients on a contract basis.", ["independent developer", "contract developer", "freelance programmer"]],
      ["freelance-designer", "Freelance Designer", "Takes on design projects for multiple clients.", ["independent designer", "contract designer"]],
      ["freelance-writer", "Freelance Writer", "Writes articles, copy and content for clients.", ["ghostwriter", "contract writer", "content freelancer"]],
      ["consultant-independent", "Independent Consultant", "Advises clients in a specialist domain.", ["independent advisor", "solo consultant"]],
    ]),
    spec("small-business", "Small Business & Retail", "Owns and runs local businesses.", [
      ["small-business-owner", "Small Business Owner", "Owns and operates a local enterprise.", ["entrepreneur local", "shop owner", "proprietor"]],
      ["retail-manager", "Retail Manager", "Runs a shop or retail chain operations.", ["store manager", "retail operations manager"]],
      ["franchise-owner", "Franchise Owner", "Operates a franchised business unit.", ["franchisee", "franchise operator"]],
      ["coaching-professional", "Coaching Professional", "Runs a coaching or training practice independently.", ["life coach", "business coach", "certified coach"]],
    ]),
    spec("creator-economy", "Creator & Platform Economy", "Builds audiences and products on digital platforms.", [
      ["content-creator", "Content Creator", "Produces videos, posts or courses for an audience.", ["youtuber", "instagram creator", "newsletter creator"]],
      ["course-creator", "Course Creator", "Builds and sells online courses.", ["online educator", "udemy instructor", "elearning creator"]],
      ["affiliate-marketer", "Affiliate Marketer", "Earns commission promoting products and services.", ["affiliate publisher", "partner marketer"]],
      ["stock-trader-independent", "Independent Trader", "Trades financial instruments for own account.", ["day trader", "prop trader independent", "crypto trader"]],
    ]),
  ]),

  /* ------------------------------------------------ 22. Skilled trades */
  ind("skilled-trades", "Skilled trades and vocational careers", [
    spec("building-trades", "Building & Construction Trades", "Builds and maintains physical structures.", [
      ["electrician", "Electrician", "Installs and repairs electrical systems.", ["wireman", "electrical technician", "domestic electrician"]],
      ["plumber", "Plumber", "Installs and repairs water and sanitation systems.", ["pipe fitter", "sanitary plumber"]],
      ["carpenter", "Carpenter", "Builds and repairs wooden structures and fittings.", ["woodworker", "joiner", "cabinet maker"]],
      ["mason", "Mason / Bricklayer", "Builds walls and structures with brick and stone.", ["bricklayer", "stone mason", "concrete worker"]],
      ["painter-decorator", "Painter & Decorator", "Prepares and finishes surfaces with paint and coatings.", ["house painter", "decorator", "polisher"]],
    ]),
    spec("mechanic-technical-trades", "Mechanic & Technical Trades", "Maintains vehicles, machines and equipment.", [
      ["automotive-technician", "Automotive Technician", "Diagnoses and repairs vehicles.", ["mechanic", "car mechanic", "auto electrician", "diesel mechanic"]],
      ["hvac-technician", "HVAC Technician", "Installs and services heating and cooling systems.", ["air conditioning technician", "refrigeration technician"]],
      ["welder", "Welder / Fabricator", "Joins and fabricates metal structures.", ["fabrication welder", "arc welder", "miller welder"]],
      ["cnc-operator", "CNC Operator", "Runs computer-controlled machine tools.", ["cnc machinist", "lathe operator", "mill operator"]],
      ["industrial-electrician", "Industrial Electrician", "Maintains plant electrical and control systems.", ["maintenance electrician", "instrumentation technician"]],
    ]),
    spec("personal-technical-services", "Personal & Technical Services", "Delivers skilled hands-on services.", [
      ["beautician", "Beautician", "Provides beauty treatments and grooming services.", ["salon professional", "spa therapist"]],
      ["tailor", "Tailor / Dressmaker", "Makes and alters custom clothing.", ["dressmaker", "alteration specialist", "boutique tailor"]],
      ["locksmith", "Locksmith", "Installs, repairs and opens locking systems.", ["lock technician", "safe technician"]],
      ["dental-technician", "Dental Technician", "Fabricates dental prosthetics and appliances.", ["dental lab technician", "orthodontic technician"]],
      ["optician", "Optician", "Fits and dispenses corrective eyewear.", ["optical technician", "spectacles dispenser"]],
    ]),
  ]),

  /* ------------------------------------------------ 23. Emerging professions */
  ind("emerging-interdisciplinary", "Emerging and interdisciplinary professions", [
    spec("ai-creative", "AI & Creative Technology", "Builds with generative AI and new media.", [
      ["ai-artist", "AI Artist", "Creates artwork using generative AI tools and models.", ["generative artist", "ai creative", "prompt artist"]],
      ["prompt-engineer", "Prompt Engineer", "Designs and optimises prompts for AI systems.", ["ai prompt specialist", "llm prompt designer"]],
      ["ai-trainer", "AI Trainer / Evaluator", "Evaluates and improves AI model outputs.", ["rlhf trainer", "ai data annotator lead", "model evaluator"]],
      ["xr-developer", "XR Developer", "Builds virtual, augmented and mixed reality experiences.", ["vr developer", "ar developer", "unity xr developer"]],
    ]),
    spec("new-economy-roles", "New Economy Roles", "Roles created by new platforms and business models.", [
      ["community-manager", "Community Manager", "Builds and nurtures communities around products and causes.", ["community lead", "discord manager", "community operations"]],
      ["product-educator", "Product Educator", "Teaches customers to succeed with complex products.", ["customer educator", "enablement specialist", "training manager saas"]],
      ["sustainability-analyst", "Sustainability Analyst", "Measures and reports environmental and social impact.", ["esg analyst", "impact analyst"]],
      ["remote-work-consultant", "Remote Work Consultant", "Helps organisations design distributed work.", ["distributed work consultant", "async work coach"]],
    ]),
    spec("space-emerging", "Space & Frontier Fields", "Frontier careers in space and new domains.", [
      ["space-scientist", "Space Scientist", "Researches planets, space physics and exploration.", ["planetary scientist", "space research scientist"]],
      ["drone-operator", "Drone Operator", "Flies drones for mapping, inspection and media.", ["uav pilot", "drone pilot certified", "aerial surveyor"]],
      ["synthetic-biologist", "Synthetic Biologist", "Engineers biological systems for new applications.", ["bioengineer", "biodesigner"]],
      ["quantum-researcher", "Quantum Researcher", "Researches quantum computing and technologies.", ["quantum scientist", "quantum computing researcher"]],
    ]),
  ]),

  /* ------------------------------------------------ 24. Defence & security */
  ind("defence-security", "Defence, armed forces and security services", [
    spec("military-services", "Armed Forces & Military Service", "Serves in the Indian Army, Navy, Air Force and Coast Guard.", [
      ["army-officer", "Army Officer", "Commands troops and leads operations in the Indian Army after NDA/ACA/CDS entry and training.", ["military officer", "army captain", "defence services officer"], "defence-eligibility"],
      ["navy-officer", "Navy Officer", "Serves at sea and ashore in the Indian Navy after NDA/SSC entry.", ["naval officer", "sailor officer", "indian navy officer"], "defence-eligibility"],
      ["air-force-officer", "Air Force Officer", "Flies or supports air operations in the Indian Air Force after AFCAT/NDA entry.", ["iaf officer", "air force pilot officer", "flying officer"], "defence-eligibility"],
      ["coast-guard-officer", "Coast Guard Officer", "Conducts maritime law enforcement and rescue in the Indian Coast Guard.", ["indiancoast guard officer", "cg officer"], "defence-eligibility"],
      ["jco", "Junior Commissioned Officer", "Leads soldiers as a JCO in the Army, Navy or Air Force after Agniveer/technical entry.", ["junior commissioned officer", "havaldar", "naik"], "defence-eligibility"],
      ["sailor-airman", "Sailor / Airman", "Enlists as a sailor in the Navy or airman in the Air Force through Agnipath/Mrinmayi entry.", ["agniveer", "enrolled sailor", "air force airman"], "defence-eligibility"],
    ]),
    spec("defence-civilian", "Defence Civilian & Technical Roles", "Civilian careers inside defence R&D, logistics, procurement and medical services.", [
      ["defence-engineer", "Defence Engineer", "Designs and maintains defence equipment and platforms.", ["ordnance factory engineer", "defence production engineer"]],
      ["drdo-scientist", "DRDO Scientist", "Researches defence technology at DRDO labs after GATE/graduate entry.", ["defence research scientist", "defence scientist"]],
      ["defence-logistics-officer", "Defence Logistics Officer", "Manages defence stores, supply chains and procurement.", ["ordnance depot officer", "defence stores officer"]],
      ["defence-procurement", "Defence Procurement Specialist", "Runs defence contracts, tenders and acquisition processes.", ["defence acquisition officer", "defence contract manager"]],
      ["military-doctor", "Military Doctor", "Provides healthcare to armed forces as a commissioned medical officer.", ["army medical corps officer", "naval doctor", "air force doctor"], "defence-eligibility"],
      ["defence-analyst", "Defence Analyst", "Analyses defence policy, budgets and strategic affairs.", ["ministry of defence analyst", "defence policy researcher"]],
    ]),
    spec("defence-intelligence", "Intelligence & Strategic Roles", "Analyses threats, signals and strategic information for defence and security.", [
      ["intelligence-officer", "Intelligence Officer", "Gathers and analyses intelligence for defence and security agencies.", ["defence intelligence officer", "military intelligence officer"]],
      ["cryptanalyst", "Cryptanalyst / Signals Analyst", "Breaks and protects coded communications and signals.", ["signals analyst", "cryptography analyst defence"]],
      ["strategic-analyst", "Strategic Analyst", "Studies geopolitical and military developments for policy.", ["defence strategist", "geopolitical analyst"]],
      ["cyber-defence-specialist", "Cyber Defence Specialist", "Defends defence networks against cyber threats.", ["defence cyber security officer", "military cyber analyst"]],
    ]),
  ]),

  /* ------------------------------------------------ 25. Public safety & emergency */
  ind("public-safety-emergency", "Police, fire and emergency services", [
    spec("police-services", "Police & Law Enforcement", "Serves in police forces, investigation and crime prevention.", [
      ["police-officer", "Police Officer", "Enforces law, patrols and maintains public order after State PSC entry.", ["police constable", "ips officer", "law enforcement officer"], "police-eligibility"],
      ["police-inspector", "Police Inspector", "Leads investigations and supervises station operations.", ["inspector of police", "psi officer", "station house officer"]],
      ["detective", "Detective / Investigating Officer", "Investigates crimes and builds prosecutable cases.", ["crime investigator", "io police", "cid officer"]],
      ["cybercrime-investigator", "Cybercrime Investigator", "Investigates online fraud, hacking and digital crime.", ["cyber cell officer", "digital crime investigator"]],
      ["traffic-policeman", "Traffic Police Officer", "Enforces traffic rules and manages road safety.", ["traffic inspector", "highway patrol officer"]],
    ]),
    spec("emergency-services", "Fire, Rescue & Disaster Response", "Responds to fires, disasters and medical emergencies.", [
      ["firefighter", "Firefighter", "Fights fires and performs technical rescue after state recruitment.", ["fire service officer", "fireman", "rescue firefighter"]],
      ["disaster-management-officer", "Disaster Management Officer", "Plans and coordinates disaster response and mitigation.", ["dm officer ndma", "relief commissioner", "emergency response coordinator"]],
      ["search-rescue-specialist", "Search & Rescue Specialist", "Leads rescue operations in mountains, water and urban disasters.", ["sar specialist", "mountain rescue officer", "ndrf operative"]],
      ["emergency-manager", "Emergency Manager", "Designs emergency preparedness and response systems for organisations.", ["emergency operations manager", "crisis manager"]],
    ]),
  ]),

  /* ------------------------------------------------ 26. Performing arts */
  ind("performing-arts", "Performing arts and theatre", [
    spec("acting-theatre", "Acting & Theatre", "Performs and creates live theatre and screen acting.", [
      ["actor", "Actor", "Performs roles in theatre, film and television.", ["film actor", "theatre actor", "character artist"]],
      ["theatre-artist", "Theatre Artist", "Performs in live stage productions as actor or artist.", ["stage performer", "theatre performer", "drama artist"]],
      ["stage-director", "Stage Director", "Directs plays, rehearsals and live productions.", ["theatre director", "drama director", "play director"]],
      ["playwriter", "Playwright / Scriptwriter", "Writes plays, screenplays and stage texts.", ["dramatist", "screenwriter", "script writer"]],
      ["voice-actor", "Voice Actor", "Lends voices to animation, dubbing and audiobooks.", ["dubbing artist", "voice over artist", "audiobook narrator"]],
    ]),
    spec("music-dance", "Music & Dance", "Performs and creates music and dance professionally.", [
      ["musician", "Musician / Instrumentalist", "Performs music professionally on instruments.", ["instrumentalist", "classical musician", "performing artist"]],
      ["singer", "Singer / Vocalist", "Performs vocals across genres and mediums.", ["playback singer", "classical singer", "vocal artist"]],
      ["dancer", "Dancer / Choreographer", "Performs and creates dance for stage, screen and events.", ["choreographer", "classical dancer", "dance artist"]],
      ["music-composer", "Music Composer", "Writes music for films, ads and recordings.", ["film composer", "music director composer", "songwriter composer"]],
      ["music-producer", "Music Producer", "Records, mixes and produces music releases.", ["audio producer music", "record producer"]],
    ]),
  ]),

  /* ------------------------------------------------ 27. Gaming & esports */
  ind("gaming-esports", "Gaming and esports", [
    spec("game-design-development", "Game Design & Development", "Designs and builds video games.", [
      ["level-designer", "Level Designer", "Designs game levels, worlds and encounter layouts.", ["game level designer", "environment designer games"]],
      ["game-artist", "Game Artist", "Creates characters, environments and assets for games.", ["game concept artist", "game illustrator", "character artist games"]],
      ["game-programmer", "Game Programmer", "Codes gameplay systems and engine features.", ["gameplay programmer", "unity developer games", "game engine programmer"]],
      ["game-animator", "Game Animator", "Animates characters and systems for games.", ["character animator games", "game animation artist"]],
      ["game-qa-tester", "Game QA Tester", "Tests games for bugs and playability before release.", ["game tester", "qa analyst games", "game quality analyst"]],
      ["game-producer", "Game Producer", "Plans schedules, budgets and teams for game projects.", ["game project manager", "producer games"]],
    ]),
    spec("esports", "Esports & Gaming Business", "Competes in and runs professional esports.", [
      ["esports-player", "Esports Player", "Competes professionally in titles like Valorant, BGMI or FIFA.", ["pro gamer", "competitive gamer", "esports athlete"]],
      ["esports-coach", "Esports Coach", "Trains teams on strategy, mechanics and scrims.", ["gaming coach", "team coach esports"]],
      ["esports-caster", "Esports Caster / Analyst", "Casts matches and analyses gameplay for broadcasts.", ["shoutcaster", "esports commentator", "game analyst caster"]],
      ["game-journalist", "Game Journalist / Critic", "Reviews games and covers the industry.", ["games journalist", "gaming writer", "game reviewer"]],
    ]),
  ]),

  /* ------------------------------------------------ 28. Fine arts & crafts */
  ind("fine-arts-crafts", "Fine arts, crafts and heritage", [
    spec("visual-arts", "Visual Arts & Crafts", "Creates fine art and craft objects.", [
      ["painter", "Painter / Artist", "Creates paintings in various media and styles.", ["fine artist", "oil painter", "watercolour artist"]],
      ["sculptor", "Sculptor", "Creates three-dimensional art in clay, stone or metal.", ["sculpture artist", "stone sculptor", "clay sculptor"]],
      ["ceramic-artist", "Ceramic Artist", "Creates pottery and ceramic objects.", ["potter", "ceramist", "kumhar artist"]],
      ["printmaker", "Printmaker / Artist", "Creates prints using etching, lithography and block printing.", ["print artist", "block printer", "lithographer"]],
    ]),
    spec("art-heritage", "Art Heritage & Curation", "Preserves, restores and presents art and heritage.", [
      ["art-restorer", "Art Restorer / Conservator", "Restores and preserves artworks and artefacts.", ["art conservator", "painting restorer", "heritage conservator"]],
      ["art-curator", "Art Curator", "Selects, researches and presents art exhibitions.", ["museum curator", "gallery curator", "curator art"]],
      ["textile-artist", "Textile Artist", "Creates textile art, weaving and fibre work.", ["weaver artist", "batik artist", "fibre artist"]],
      ["museum-educator", "Museum Educator", "Designs learning programmes for museums and heritage sites.", ["heritage educator", "museum interpreter"]],
    ]),
  ]),

  /* ------------------------------------------------ 29. Social & community */
  ind("social-community", "Social work and community development", [
    spec("social-services", "Social Work & Welfare", "Supports vulnerable individuals, families and communities.", [
      ["social-worker", "Social Worker", "Assesses needs and connects people to services and support.", ["msw worker", "case worker", "community social worker"], "social-work-eligibility"],
      ["ngo-programme-manager", "NGO Programme Manager", "Plans and runs programmes for non-profits.", ["ngO program officer", "development programme manager", "project officer ngo"]],
      ["community-worker", "Community Worker / Worker", "Works directly with communities on development and welfare.", ["community organiser", "field worker social", "gram sewak"]],
      ["rehabilitation-specialist", "Rehabilitation Specialist", "Supports recovery of persons with disabilities or addiction.", ["rehab counsellor", "disability rehabilitation officer"]],
    ]),
    spec("humanitarian-development", "Humanitarian & Development", "Responds to crises and drives development programmes.", [
      ["humanitarian-worker", "Humanitarian Worker", "Delivers aid and protection in crisis settings.", ["relief worker", "humanitarian officer", "field coordinator ngo"]],
      ["development-officer", "Development Officer", "Implements rural and social development programmes.", ["rural development officer", "block development officer", "bdo"]],
      ["fundraising-manager", "Fundraising Manager", "Raises funds for social causes and NGOs.", ["resource mobilisation officer", "donor relations manager"]],
      ["child-welfare-officer", "Child Welfare Officer", "Protects children through statutory and NGO systems.", ["child protection officer", "juvenile welfare officer"]],
    ]),
  ]),

  /* ------------------------------------------------ 30. Writing & language */
  ind("writing-language", "Writing, editing and language services", [
    spec("writing-professions", "Writing Professions", "Writes and edits content professionally.", [
      ["creative-writer", "Creative Writer / Author", "Writes fiction, poetry and narrative non-fiction.", ["author", "novelist", "fiction writer"]],
      ["technical-writer", "Technical Writer", "Writes manuals, documentation and API docs.", ["documentation writer", "help writer", "dev writer"]],
      ["screenwriter-tv", "TV & Film Scriptwriter", "Writes scripts for serials, films and streaming.", ["tv writer", "web series writer", "dialogue writer"]],
      ["ghostwriter", "Ghostwriter", "Writes content published under someone else's name.", ["memoir ghostwriter", "business ghostwriter"]],
    ]),
    spec("language-services", "Editing, Translation & Language", "Edits, translates and studies language professionally.", [
      ["proofreader", "Proofreader / Copy Editor", "Corrects grammar, style and consistency in text.", ["copy editor", "proof editor", "language editor"]],
      ["translator", "Translator", "Converts text between languages accurately.", ["language translator", "certified translator", "localisation translator"]],
      ["linguist", "Linguist", "Studies language structure, history and use.", ["computational linguist", "historical linguist"]],
      ["content-strategist", "Content Strategist", "Plans content that meets audience and business goals.", ["content planner", "editorial strategist"]],
      ["sub-editor", "Sub-Editor / Desk Editor", "Edits news and articles for publication on deadline.", ["copy desk editor", "news sub editor"]],
    ]),
  ]),
];

/* ------------------------------------------------------------------ */
/* Indexes                                                             */
/* ------------------------------------------------------------------ */

export type RoleContext = {
  industry: TaxonomyIndustry;
  spec: TaxonomySpec;
  sub?: TaxonomySub;
  role: TaxonomyRole;
};

const contexts: RoleContext[] = careerTaxonomy.flatMap((industry) =>
  industry.specializations.flatMap((s) => [
    ...s.roles.map((r) => ({ industry, spec: s, role: r })),
    ...(s.subs ?? []).flatMap((sub) =>
      sub.roles.map((r) => ({ industry, spec: s, sub, role: r })),
    ),
  ]),
);

export const roleContexts: RoleContext[] = contexts;

const roleIndex = new Map(contexts.map((c) => [c.role.id, c]));

export function getRoleContext(roleId: string): RoleContext | undefined {
  return roleIndex.get(roleId);
}

export function listRoleIds(): string[] {
  return contexts.map((c) => c.role.id);
}
