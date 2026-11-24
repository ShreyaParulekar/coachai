import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

/** Profiles for the taxonomy expansion: new industries, new specs and eligibility-gated roles. */
export const profiles: Record<string, AssessmentProfile> = {
  "defence-security": prof(
    [
      s("discipline-physical", "Discipline and physical standards", 3, ["fitness", "discipline", "physical standards", "pta", "uniform", "regulations"], [], "Service careers enforce physical and conduct standards that most civilian jobs do not."),
      s("defence-knowledge", "Defence organisation and procedures", 3, ["defence", "military", "chain of command", "defence procedures", "operations"], [], "Every defence role operates inside strict hierarchy and procedure."),
      s("security-awareness", "Security and threat awareness", 2, ["security", "threats", "intelligence basics", "cyber awareness", "vigilance"], [], "Security roles exist to anticipate and prevent threats before they materialise."),
      s("technical-foundation", "Technical and operational foundation", 2, ["technical", "equipment", "systems", "logistics", "maintenance"], [], "Defence technology and logistics roles need solid mechanical and systems basics."),
      s("communication-field", "Field communication and reporting", 2, ["radio", "reporting", "briefing", "documentation", "coordination"], [], "Information moves through formal channels; clear reporting prevents errors."),
      s("leadership-field", "Leadership under pressure", 1, ["leadership", "command", "teamwork", "stress", "decision making"], [], "Leaders in uniform make time-critical decisions with incomplete information."),
    ],
    [
      q("df-orders", "defence-knowledge", "You receive an order from a senior officer that conflicts with a safety regulation. What is correct?", ["Follow the order silently", "Seek clarification through proper channel and flag the safety conflict", "Refuse publicly", "Ask a junior colleague"], 1, "Chain of command is absolute, but safety conflicts must be raised through proper channels — never ignored, never defied theatrically."),
      q("df-intel", "security-awareness", "You notice an unauthorised person repeatedly near a restricted area. What do you do?", ["Confront them aggressively", "Observe, document and report through the security protocol without alerting them", "Ignore it", "Post about it online"], 1, "Vigilance means reporting through proper channels; confronting or publicising can compromise security."),
      q("df-exam", "discipline-physical", "A candidate fails the physical fitness test but scores well academically. What is the honest advice?", ["Fitness does not matter", "Both are mandatory: prepare for re-test and maintain training — medical and physical standards are non-negotiable entry requirements", "Bribe the examiner", "Take a different unrelated career"], 1, "Defence eligibility requires academic, physical and medical standards together; verify current rules on official recruitment notifications."),
    ],
    [
      p("Physical training plan", "Beginner", ["discipline-physical"], "Build a 12-week fitness plan covering strength, endurance and flexibility for service selection. Practises physical preparation; needs no equipment. Outcome: a measurable training log."),
      p("Defence awareness research", "Beginner", ["defence-knowledge", "security-awareness"], "Research one Indian defence force's structure and write a one-page briefing. Practises domain knowledge; needs official sources. Outcome: an accurate briefing note."),
      p("Radio communication drill", "Intermediate", ["communication-field", "defence-knowledge"], "Record standard radio procedure practice (call signs, read-back, brevity codes) and self-assess. Practises field communication; needs a microphone. Outcome: a scored practice recording."),
      p("Security scenario tabletop", "Intermediate", ["security-awareness", "leadership-field"], "Run a tabletop exercise: unauthorised access scenario with roles, decisions and escalation path. Practises threat response; needs participants. Outcome: a scenario report with lessons."),
      p("Logistics supply plan", "Expert", ["technical-foundation", "defence-knowledge"], "Plan a field supply chain for a simulated unit: rations, fuel, spares and documentation. Practises logistics reasoning; needs constraints. Outcome: a feasible supply plan."),
      p("Leadership under pressure case", "Expert", ["leadership-field", "defence-knowledge", "communication-field"], "Analyse a published military leadership case and write a decision-review paper. Practises command judgement; needs the case. Outcome: an analytical review."),
    ],
  ),

  "defence-eligibility": prof(
    [
      s("eligibility-rules", "Eligibility rules and recruitment process", 3, ["eligibility", "recruitment", "exam", "selection process", "notifications"], [], "Defence entry is gated by education, exam, medical and physical standards that must all be met."),
      s("academic-preparation", "Academic preparation for defence exams", 3, ["mathematics", "physics", "english", "general knowledge", "exam preparation"], ["khan-stats", "khan-linear-algebra"], "Written exams test mathematics, science and general awareness."),
      s("physical-preparation", "Physical and medical preparation", 2, ["fitness", "medical standards", "physical test", "vision", "height"], [], "Physical measurement tests and medical standards are separate mandatory gates."),
      s("career-pathway", "Career pathway planning", 2, ["career progression", "training", "commission", "enrolment", "specialisation"], [], "Different entries (NDA, AFCAT, Agniveer, CDS) lead to different roles and conditions."),
      s("documentation", "Documentation and application process", 2, ["documents", "application", "certificates", "portal", "verification"], [], "Applications require precise documents; errors delay or disqualify candidates."),
      s("service-orientation", "Service orientation", 1, ["service", "patriotism", "discipline", "commitment", "sacrifice"], [], "Service careers demand long-term commitment and willingness to serve anywhere."),
    ],
    [
      q("de-eligibility", "eligibility-rules", "A candidate meets the age and education criteria but has not attempted the written exam yet. What is the correct sequence?", ["Apply directly for training", "Check the official notification, register for the exam, then meet medical and physical standards in order", "Skip the exam; physical test is enough", "Apply after 5 years"], 1, "Defence selection is a documented sequence — verify the current notification rather than relying on memory."),
      q("de-medical", "physical-preparation", "A candidate is medically unfit in one category but fit otherwise. What is the honest path?", ["Hide it and apply anyway", "Understand the specific standard, seek specialist evaluation if appealable, and know which roles may have different medical criteria", "Give up permanently", "Bribe the medical board"], 1, "Medical standards are strict but specific; honest assessment beats concealment which ends careers."),
      q("de-career", "career-pathway", "A student wants a desk-based defence role but only knows about combat arms. What should they research?", ["Only army infantry", "Technical, medical, logistics and educational entries in defence services — many civilian-equivalent roles exist", "Only navy", "Nothing; all roles are identical"], 1, "Defence offers technical, medical, engineering and support entries beyond combat arms — research the specific entry schemes."),
    ],
    [
      p("Eligibility audit", "Beginner", ["eligibility-rules", "documentation"], "Pick one defence entry (NDA/AFCAT/Agniveer) and document its eligibility criteria from official sources. Practises process research; needs official notifications. Outcome: a criteria checklist."),
      p("Exam syllabus map", "Beginner", ["academic-preparation"], "Map one defence exam's syllabus into a 8-week study plan. Practises exam preparation; needs the syllabus. Outcome: a structured study plan."),
      p("Fitness baseline test", "Intermediate", ["physical-preparation", "academic-preparation"], "Take a baseline physical test (run, push-ups, height/weight) and log results against typical standards. Practises self-assessment; needs a track and scale. Outcome: a fitness baseline report."),
      p("Document checklist", "Intermediate", ["documentation", "eligibility-rules"], "Build a complete document checklist for a defence application including certificates and photographs. Practises process compliance; needs the notification. Outcome: a checklist."),
      p("Service role comparison", "Expert", ["career-pathway", "service-orientation"], "Compare three defence entries (combat, technical, medical) on role, training, service conditions and progression. Practises career research; needs official sources. Outcome: a comparison matrix."),
      p("Mock selection week", "Expert", ["academic-preparation", "physical-preparation", "career-pathway"], "Run a one-week mock selection: practice test + fitness + group discussion + interview prep. Practises selection readiness; needs study material. Outcome: a readiness report."),
    ],
  ),

  "public-safety-emergency": prof(
    [
      s("law-enforcement", "Law enforcement and investigation", 3, ["police", "law", "investigation", "crime prevention", "patrol", "first information report"], [], "Policing is applied law enforcement; procedure and evidence protect both officer and public."),
      s("emergency-response", "Emergency response and rescue", 3, ["emergency", "rescue", "fire", "first aid", "disaster", "evacuation"], [], "Emergencies are time-critical; trained response saves lives before help arrives."),
      s("public-order", "Public order and community safety", 2, ["public order", "crowd management", "community policing", "traffic", "safety"], [], "Order is maintained through presence, communication and de-escalation, not force."),
      s("physical-readiness", "Physical and mental readiness", 2, ["fitness", "stress", "mental health", "endurance", "resilience"], [], "Emergency work is physically and psychologically demanding; readiness is a job requirement."),
      s("reporting-procedure", "Reporting and procedure", 2, ["fir", "reports", "procedure", "evidence", "documentation", "chain of custody"], [], "Legal outcomes depend on procedural accuracy; sloppy reports lose cases."),
      s("communication-field", "Field communication", 1, ["radio", "briefing", "public communication", "coordination", "translation"], [], "Coordinating response across agencies requires clear, standard communication."),
    ],
    [
      q("ps-scene", "emergency-response", "You arrive at an accident scene with casualties and a fuel leak. What is your first priority?", ["Photograph the scene", "Make the scene safe, control hazards (fuel, traffic) and start casualty care — evidence comes after safety", "Question witnesses first", "Wait for senior officers"], 1, "Safety and life-saving precede investigation; a second casualty from an unsafe scene is the classic failure."),
      q("ps-evidence", "reporting-procedure", "A witness changes their statement the next day. What must you preserve?", ["Only the latest statement", "Both statements, timestamps and the chain of custody of all evidence collected", "Nothing; witnesses lie", "The video only"], 1, "Documentary integrity is everything; contradictory statements are normal and must be recorded, not resolved by deletion."),
      q("ps-crowd", "public-order", "A crowd gathers at a protest and becomes agitated. What is the correct approach?", ["Charge immediately", "Establish presence, communicate, de-escalate through dialogue and protect bystanders before enforcing", "Ignore it", "Use maximum force"], 1, "Crowd situations are managed through communication and graduated response; force is the last resort."),
    ],
    [
      p("Incident report", "Beginner", ["reporting-procedure", "law-enforcement"], "Write a structured incident report for a simulated theft with timeline, witnesses and evidence list. Practises procedural documentation; needs a scenario. Outcome: a complete FIR-style report."),
      p("Fitness and stress log", "Beginner", ["physical-readiness"], "Log a week of physical training plus a stress-management practice and reflect on readiness. Practises physical preparation; needs a notebook. Outcome: a readiness journal."),
      p("Fire safety walkthrough", "Intermediate", ["emergency-response", "public-order"], "Conduct a fire-safety walkthrough of a building: exits, extinguishers, hazards and evacuation plan. Practises hazard assessment; needs a building. Outcome: a safety checklist report."),
      p("De-escalation role-play", "Intermediate", ["public-order", "communication-field", "physical-readiness"], "Role-play three de-escalation scenarios (argument, crowd, medical emergency) and document the approach. Practises conflict resolution; needs a partner. Outcome: a de-escalation playbook."),
      p("Emergency plan for an event", "Expert", ["emergency-response", "public-order", "communication-field"], "Design a full emergency response plan for a public event: hazards, roles, comms, evacuation. Practises emergency planning; needs event details. Outcome: an adoptable plan."),
      p("Case study analysis", "Expert", ["law-enforcement", "reporting-procedure", "physical-readiness"], "Analyse a published policing or disaster case: decisions, outcomes and lessons. Practises professional analysis; needs the case. Outcome: an analytical report."),
    ],
  ),

  "police-eligibility": prof(
    [
      s("eligibility-rules", "Eligibility rules and recruitment", 3, ["eligibility", "state psc", "exam", "recruitment", "physical standards"], [], "Police recruitment varies by state through State PSC exams plus physical and medical standards."),
      s("academic-preparation", "Academic preparation", 3, ["mathematics", "reasoning", "general knowledge", "english", "current affairs"], ["khan-stats"], "State PSC papers test maths, reasoning, GK and language."),
      s("physical-preparation", "Physical and medical preparation", 2, ["fitness", "physical test", "medical", "height", "endurance"], [], "Physical measurement tests (PMT) and medical standards are mandatory."),
      s("service-orientation", "Service orientation", 2, ["service", "public duty", "integrity", "discipline", "community"], [], "Policing is a public service role demanding integrity and restraint."),
      s("career-pathway", "Career pathway planning", 1, ["promotion", "training", "specialisation", "career progression"], [], "Police careers progress through ranks, specialisations and departmental exams."),
      s("documentation", "Documentation and process", 1, ["documents", "application", "certificates", "verification"], [], "Applications need accurate documents per state rules."),
    ],
    [
      q("pe-process", "eligibility-rules", "A candidate wants to join the police force. What determines the correct path?", ["One national exam for all India", "The specific state's PSC notification — exams, physical standards and documents differ by state", "Only physical test", "Direct application to the station"], 1, "Police recruitment is state-specific through State Public Service Commissions — verify the state's official notification."),
      q("pe-standards", "physical-preparation", "A candidate meets the education requirement but fails the height standard by 1 cm. What is accurate?", ["Height doesn't matter", "Physical standards are strict category requirements — check if the standard varies by category or state rules allow review", "Pay and adjust", "Ignore it"], 1, "Height/medical standards are hard requirements; only official criteria or medical boards can change outcomes."),
      q("pe-role", "career-pathway", "An aspirant thinks police work is only patrol duty. What else should they research?", ["Nothing else exists", "Investigation, cybercrime, traffic, forensic, commando and administrative wings offer specialisations", "Only desk jobs", "Only traffic police"], 1, "Police forces have diverse specialised wings beyond patrol — research before choosing."),
    ],
    [
      p("State PSC research", "Beginner", ["eligibility-rules", "documentation"], "Pick your state and document its police recruitment process: exam, eligibility, documents. Practises process research; needs official sources. Outcome: a state-specific checklist."),
      p("Exam syllabus plan", "Beginner", ["academic-preparation"], "Map your state's police exam syllabus into a 10-week study plan. Practises exam preparation; needs the syllabus. Outcome: a study schedule."),
      p("Fitness baseline", "Intermediate", ["physical-preparation", "service-orientation"], "Take a baseline physical test (100m run, long jump, shot put equivalents) and track progress over 8 weeks. Practises physical prep; needs open space. Outcome: a fitness log."),
      p("GK and current affairs log", "Intermediate", ["academic-preparation"], "Keep a 4-week current-affairs and GK log covering national, state and police-relevant topics. Practises exam prep; needs newspapers. Outcome: a topic log."),
      p("Role comparison", "Expert", ["career-pathway", "service-orientation"], "Compare police specialisations (detective, cyber, commando, traffic) on work, training and progression. Practises career research; needs official sources. Outcome: a comparison matrix."),
      p("Mock exam + interview prep", "Expert", ["academic-preparation", "service-orientation"], "Take a timed mock paper and prepare structured answers for interview scenarios. Practises selection readiness; needs sample papers. Outcome: a scored mock and answer bank."),
    ],
  ),

  "social-work-eligibility": prof(
    [
      s("eligibility-rules", "Eligibility and certification rules", 3, ["eligibility", "msw", "social work degree", "certification", "registration", "requirements"], [], "Social work roles often require degrees (MSW/BSSW), registration or NGO experience — verify specific employer rules."),
      s("academic-preparation", "Academic and skills preparation", 3, ["social sciences", "psychology basics", "research", "report writing", "counselling basics"], [], "Social work education covers human behaviour, policy, research and practice."),
      s("field-practice", "Field practice and community engagement", 2, ["fieldwork", "community", "case management", "needs assessment", "documentation"], [], "Effective social work happens in communities, not just offices."),
      s("ethical-practice", "Ethics and professional boundaries", 2, ["ethics", "confidentiality", "boundaries", "child protection", "vulnerability"], [], "Vulnerable clients demand strict ethics, confidentiality and safeguarding."),
      s("programme-skills", "Programme and project skills", 2, ["planning", "monitoring", "reporting", "budgets", "stakeholders"], ["excel-help"], "NGO and development roles require programme management competence."),
      s("empathy-communication", "Empathy and communication", 1, ["empathy", "listening", "counselling", "communication", "cultural sensitivity"], [], "Trust is built through genuine listening and cultural respect."),
    ],
    [
      q("sw-eligibility", "eligibility-rules", "A graduate wants an NGO social worker role requiring MSW. They have a BBA. What is accurate?", ["BBA is enough", "Check the specific role's requirements — many need social work degrees or equivalent field experience; some accept related degrees with experience", "No education needed", "Only PH.d works"], 1, "Requirements vary by employer and role; verify on the specific job posting or organisation."),
      q("sw-ethics", "ethical-practice", "A client discloses abuse of a child. What must a social worker do?", ["Keep it confidential always", "Follow mandatory reporting and child-protection protocols while maintaining appropriate confidentiality", "Confront the family alone", "Ignore it"], 1, "Child protection overrides confidentiality; know your jurisdiction's mandatory reporting rules."),
      q("sw-assessment", "field-practice", "A family reports multiple needs: housing, income, child's education. What is the right first step?", ["Solve everything at once", "Assess and prioritise needs, then connect them to the appropriate services with a follow-up plan", "Give cash immediately", "Refer and forget"], 1, "Structured needs assessment and referral is the professional method; holistic but prioritised."),
    ],
    [
      p("Needs assessment exercise", "Beginner", ["field-practice", "empathy-communication"], "Conduct a mock needs assessment interview and document findings in a structured format. Practises assessment; needs a partner. Outcome: an assessment record."),
      p("NGO landscape research", "Beginner", ["eligibility-rules", "programme-skills"], "Research three NGOs working in your interest area: programmes, requirements, application process. Practises sector research; needs web access. Outcome: an NGO shortlist with requirements."),
      p("Case note writing", "Intermediate", ["ethical-practice", "field-practice"], "Write a case note for a simulated client session covering presenting issue, assessment and plan. Practises documentation; needs a scenario. Outcome: a professional case note."),
      p("Programme logic model", "Intermediate", ["programme-skills", "academic-preparation"], "Build a simple logic model (inputs → activities → outputs → outcomes) for a community programme. Practises programme design; needs a programme idea. Outcome: a logic model."),
      p("Volunteer placement plan", "Expert", ["field-practice", "programme-skills", "ethical-practice"], "Plan a 3-month volunteer engagement: objectives, activities, safeguarding and reflection framework. Practises field practice; needs an organisation. Outcome: a placement plan."),
      p("Policy brief", "Expert", ["academic-preparation", "programme-skills", "empathy-communication"], "Write a one-page policy brief on a social issue affecting your community. Practises policy communication; needs research. Outcome: a publishable brief."),
    ],
  ),

  "performing-arts": prof(
    [
      s("performance-craft", "Performance craft", 3, ["acting", "theatre", "stage presence", "voice", "movement", "character"], [], "Live performance is trained craft; presence and truth separate professionals from amateurs."),
      s("rehearsal-discipline", "Rehearsal and discipline", 3, ["rehearsal", "memorisation", "discipline", "blocking", "script work"], [], "Stage work is built through repetition, punctuality and rigorous preparation."),
      s("audience-awareness", "Audience and storytelling", 2, ["audience", "storytelling", "emotion", "interpretation", "timing"], [], "Performance exists to move an audience; reading a room is a core skill."),
      s("collaboration-live", "Collaboration in live production", 2, ["ensemble", "director", "crew", "teamwork", "adaptability"], [], "Live work is ensemble work; flexibility under pressure is essential."),
      s("business-performance", "Performance business", 2, ["auditions", "portfolio", "monetisation", "self promotion", "agents"], [], "Performing arts careers are also businesses; self-promotion and contracts matter."),
      s("physical-vocal", "Physical and vocal conditioning", 1, ["voice training", "dance", "fitness", "stamina", "injury prevention"], [], "Performers' bodies are instruments; conditioning prevents breakdown."),
    ],
    [
      q("pa-memorisation", "rehearsal-discipline", "An actor forgets lines mid-performance. What is the professional response?", ["Freeze and apologise", "Stay in character, improvise minimally and recover — then fix the text afterwards", "Walk off stage", "Blame the director"], 1, "Live performance demands recovery over perfection; the show must continue."),
      q("pa-audition", "business-performance", "An actor gets a callback for a role unlike their usual type. What is the right approach?", ["Refuse; stay in type", "Prepare specifically for that role's demands while staying authentic to your instrument", "Send the same monologue", "Criticise the casting"], 1, "Range is built through deliberate challenge; typecasting is a choice, not a cage."),
      q("pa-director", "collaboration-live", "A director's vision conflicts with an actor's instinct for a scene. What is correct?", ["Insist on your version", "Explore both through rehearsal — the director's vision leads, but the actor's instrument informs it", "Refuse to perform", "Compliment privately and sabotage"], 1, "Creative conflict resolves through rehearsal and respect; hierarchy serves the production."),
    ],
    [
      p("Character study journal", "Beginner", ["performance-craft", "rehearsal-discipline"], "Pick a character and journal their objective, obstacle, tactic and inner life for a week. Practises character work; needs script. Outcome: a character analysis journal."),
      p("Cold read practice", "Beginner", ["performance-craft", "audience-awareness"], "Record yourself performing a cold-read scene and self-assess voice, body and truth. Practises performance; needs a script. Outcome: a self-reviewed recording."),
      p("Monologue preparation", "Intermediate", ["performance-craft", "rehearsal-discipline", "audience-awareness"], "Prepare and perform a 2-minute monologue with clear objective and arc. Practises solo performance; needs a monologue. Outcome: a performed piece with reflection."),
      p("Ensemble scene rehearsal", "Intermediate", ["collaboration-live", "rehearsal-discipline", "audience-awareness"], "Rehearse a 10-minute scene with partners: blocking, cues, off-book run. Practises ensemble work; needs partners and script. Outcome: a polished run."),
      p("Audition portfolio", "Expert", ["business-performance", "performance-craft"], "Prepare an audition package: headshot-ready look, two contrasting monologues and a showreel plan. Practises professional packaging; needs materials. Outcome: an audition portfolio."),
      p("Original short scene", "Expert", ["performance-craft", "audience-awareness", "collaboration-live"], "Write and perform an original 5-minute scene exploring a theme. Practises creation and performance; needs collaborators. Outcome: a performed original work."),
    ],
  ),

  "gaming-esports": prof(
    [
      s("game-systems", "Game systems and design thinking", 3, ["gameplay", "mechanics", "systems", "loops", "balance", "player psychology"], [], "Games are systems of rules and feedback; understanding them is the foundation of every role."),
      s("technical-games", "Technical game skills", 3, ["game engines", "programming", "tools", "pipelines", "debugging"], ["python-tutorial"], "Most game roles are technical at some level — engines, tools or pipelines."),
      s("visual-games", "Visual and animation craft", 2, ["art", "animation", "concept art", "3d", "character design"], [], "Game visuals carry the experience; technical skill must serve the art direction."),
      s("esports-competition", "Esports competition and coaching", 2, ["strategy", "mechanics mastery", "scrims", "team play", "performance analysis"], [], "Competitive gaming rewards deliberate practice, structure and mental resilience."),
      s("production-games", "Game production", 2, ["sprints", "milestones", "teams", "scheduling", "live ops"], [], "Games ship through disciplined production; scope and iteration decide success."),
      s("player-experience", "Player experience and testing", 1, ["playtesting", "ux games", "feedback", "retention", "analytics"], [], "Good games are built around how players actually feel and behave."),
    ],
    [
      q("gm-balance", "game-systems", "A game weapon is dominant in 80% of matches. What is the designer's correct move?", ["Ignore it; players will adapt", "Analyse win rates and usage data, then adjust cost/effectiveness or add counters", "Remove the weapon entirely", "Make it stronger"], 1, "Balance is iterative data-driven design; dominance is a signal to tune, not ignore or overcorrect."),
      q("ge-scrim", "esports-competition", "Your esports team loses scrims to the same opponent repeatedly. What should the coach do?", ["Blame the players", "Review VODs to find the strategic leak, drill that specific weakness and track improvement", "Switch games entirely", "Quit the team"], 1, "Repeated losses have identifiable causes; structured review turns them into practice targets."),
      q("gqa-bug", "player-experience", "A playtest reveals players quit at level 3. What is the correct response?", ["Ship anyway", "Investigate the funnel: is it difficulty spike, unclear goal or a bug? Fix the cause, then re-test", "Add more levels", "Lower all prices"], 1, "Funnel analysis isolates why players leave; guessing wastes the fix."),
    ],
    [
      p("Game mechanic prototype", "Beginner", ["game-systems", "technical-games"], "Prototype one game mechanic (jump physics, inventory, combo system) in a free engine or paper model. Practises system design; needs a game engine or paper. Outcome: a playable prototype."),
      p("Level design sketch", "Beginner", ["game-systems", "visual-games"], "Sketch a small level with clear goal, challenge and reward loop. Practises spatial design; needs grid paper. Outcome: a designed level layout."),
      p("Esports analysis report", "Intermediate", ["esports-competition", "game-systems"], "Watch a recorded match and write a tactical analysis: strategies, mistakes, improvement points. Practises game analysis; needs a VOD. Outcome: an analysis report."),
      p("Game pitch document", "Intermediate", ["game-systems", "production-games", "player-experience"], "Write a one-page game pitch: fantasy, core loop, target player and why it is fun. Practises game conception; needs ideas. Outcome: a pitch document."),
      p("Portfolio piece", "Expert", ["technical-games", "visual-games", "game-systems"], "Build a polished small game or asset pack demonstrating your craft for a portfolio. Practises professional output; needs engine skills. Outcome: a portfolio piece."),
      p("Esports team plan", "Expert", ["esports-competition", "production-games"], "Design a season plan for a competitive team: practice schedule, analysis routine, tryouts and content strategy. Practises team management; needs a team context. Outcome: a season plan."),
    ],
  ),

  "fine-arts-crafts": prof(
    [
      s("art-fundamentals", "Art fundamentals", 3, ["drawing", "composition", "colour", "form", "perspective", "technique"], [], "Visual art rests on fundamentals: seeing, composition and material control."),
      s("material-craft", "Material and medium craft", 3, ["materials", "medium", "tools", "surface", "process", "finish"], [], "Each medium has its own logic; mastery comes from understanding material behaviour."),
      s("conceptual-thinking", "Conceptual and critical thinking", 2, ["concept", "critique", "interpretation", "art history", "meaning"], [], "Strong work connects technique to intention; context gives art its power."),
      s("portfolio-creation", "Portfolio and presentation", 2, ["portfolio", "documentation", "photography", "exhibition", "statement"], [], "Art careers advance through how work is presented and contextualised."),
      s("art-business", "Art business", 2, ["pricing", "commissions", "galleries", "marketing", "contracts"], ["excel-help"], "Working artists run small businesses; pricing and visibility decide sustainability."),
      s("heritage-preservation", "Heritage and conservation", 1, ["conservation", "restoration", "preservation", "materials analysis", "museum"], [], "Preservation work requires scientific understanding of materials and history."),
    ],
    [
      q("fa-critique", "conceptual-thinking", "A collector criticises your work as 'too commercial'. What is the professional response?", ["Defend aggressively", "Ask what specifically feels commercial and examine whether the critique reveals a real tension in your intent", "Change everything", "Stop selling"], 1, "Critique is information; the question is whether it reveals a gap between intent and execution."),
      q("fa-pricing", "art-business", "A client offers half your usual rate for a commission. What is the right approach?", ["Accept immediately", "Explain your pricing basis, offer scope adjustment or decline politely — value is set by labour, materials and market", "Undercharge further", "Publicly shame them"], 1, "Pricing reflects real costs and value; scope flexibility beats silent discounting."),
      q("fa-restoration", "heritage-preservation", "A 200-year-old painting has flaking paint. What is the conservator's first principle?", ["Repaint it fresh", "Document condition, stabilise deterioration and use reversible treatments — never irreversible alteration", "Varnish heavily", "Clean with water"], 1, "Conservation prioritises stability and reversibility; aggressive restoration destroys historical evidence."),
    ],
    [
      p("Fundamentals sketchbook", "Beginner", ["art-fundamentals"], "Complete a 30-day sketchbook challenge: daily drawings focusing on line, value and composition. Practises fundamentals; needs paper and pencil. Outcome: a completed sketchbook."),
      p("Material study", "Beginner", ["material-craft", "art-fundamentals"], "Create three small works in different media (charcoal, watercolour, collage) and document process. Practises material exploration; needs basic supplies. Outcome: three documented studies."),
      p("Artist statement", "Intermediate", ["conceptual-thinking", "portfolio-creation"], "Write a 300-word artist statement connecting your work to intent and context. Practises articulation; needs your work. Outcome: a statement usable in applications."),
      p("Commission negotiation", "Intermediate", ["art-business", "portfolio-creation"], "Prepare a commission proposal: scope, timeline, pricing, usage rights and contract terms. Practises professional practice; needs a client scenario. Outcome: a proposal template."),
      p("Series development", "Expert", ["conceptual-thinking", "art-fundamentals", "material-craft"], "Develop a cohesive series of 5+ works around one theme with consistent visual language. Practises sustained practice; needs studio access. Outcome: a finished series."),
      p("Exhibition or show plan", "Expert", ["portfolio-creation", "art-business", "conceptual-thinking"], "Plan a small exhibition or online show: selection, hanging/order, promotion and sales. Practises presentation; needs works. Outcome: an exhibition plan."),
    ],
  ),

  "social-community": prof(
    [
      s("social-science-base", "Social science foundation", 3, ["sociology", "psychology basics", "policy", "poverty", "inequality", "systems"], [], "Community work requires understanding social structures, not just goodwill."),
      s("community-engagement", "Community engagement", 3, ["community", "participation", "stakeholders", "outreach", "trust building"], [], "Sustainable change comes from communities leading, not outsiders directing."),
      s("programme-management", "Programme and project management", 2, ["planning", "monitoring", "evaluation", "budgets", "reports"], ["excel-help"], "NGOs and development work run on structured programmes with measurable outcomes."),
      s("case-management", "Case and needs assessment", 2, ["assessment", "case notes", "referrals", "follow-up", "documentation"], [], "Individual support requires structured assessment, documentation and follow-through."),
      s("ethics-safeguarding", "Ethics and safeguarding", 2, ["ethics", "confidentiality", "child protection", "vulnerability", "boundaries"], [], "Working with vulnerable people demands strict ethical boundaries."),
      s("communication-empathy", "Communication and empathy", 1, ["listening", "counselling basics", "cultural sensitivity", "local language", "empathy"], [], "Trust is built through genuine listening and cultural humility."),
    ],
    [
      q("sc-participation", "community-engagement", "An NGO wants to 'help' a village but villagers resist. What went wrong and what now?", ["Force the programme", "The programme was designed without community input — go back, listen, co-design with residents", "Blame the villagers", "Switch villages"], 1, "Community work fails when imposed; participation must precede implementation."),
      q("sc-measure", "programme-management", "A donor asks for evidence your programme works. What do you provide?", ["Photos of smiling children", "Baseline, activity and outcome data with indicators — anecdotes don't satisfy donors", "A long story", "Nothing; trust us"], 1, "Evidence-based reporting requires indicators and data, not just emotional appeal."),
      q("sc-boundary", "ethics-safeguarding", "A beneficiary asks you to lend money personally. What is correct?", ["Lend it", "Decline professionally, explain organisational boundaries and refer to appropriate support channels", "Lend and never collect", "Report to police"], 1, "Professional boundaries protect both worker and beneficiary; personal entanglement corrupts the relationship."),
    ],
    [
      p("Community needs map", "Beginner", ["community-engagement", "social-science-base"], "Map a local community's assets, needs and stakeholders on paper. Practises community analysis; needs a neighbourhood. Outcome: a needs/assets map."),
      p("Stakeholder interview", "Beginner", ["community-engagement", "communication-empathy"], "Interview a community member or local leader and document findings respectfully. Practises engagement; needs a willing participant. Outcome: an interview note."),
      p("Case note practice", "Intermediate", ["case-management", "ethics-safeguarding"], "Write a structured case note for a simulated beneficiary session. Practises documentation; needs a scenario. Outcome: a professional case note."),
      p("Programme proposal draft", "Intermediate", ["programme-management", "social-science-base"], "Draft a one-page programme proposal: problem, approach, activities, indicators, budget. Practises programme design; needs a cause. Outcome: a proposal draft."),
      p("Field practicum plan", "Expert", ["community-engagement", "case-management", "programme-management"], "Design a 6-week community engagement practicum: objectives, activities, safeguarding and reflection. Practises field practice; needs an organisation. Outcome: a practicum plan."),
      p("Impact story with data", "Expert", ["programme-management", "communication-empathy", "social-science-base"], "Document a programme's impact combining beneficiary stories with quantitative indicators. Practises evidence communication; needs programme data. Outcome: an impact report."),
    ],
  ),

  "writing-language": prof(
    [
      s("writing-craft", "Writing craft", 3, ["grammar", "style", "structure", "voice", "editing", "clarity"], [], "Writing is a craft built on clarity, structure and revision."),
      s("genre-mastery", "Genre and format mastery", 3, ["fiction", "non-fiction", "copy", "technical", "journalism", "poetry"], [], "Each genre has conventions; mastery means knowing and bending them deliberately."),
      s("research-synthesis", "Research and synthesis", 2, ["research", "sources", "fact checking", "interviews", "analysis"], [], "Good writing is grounded in accurate, well-synthesised information."),
      s("audience-voice", "Audience and voice", 2, ["audience", "tone", "brand voice", "reader needs", "accessibility"], [], "Writing succeeds when it meets readers where they are, not where the writer is."),
      s("language-mastery", "Language and linguistics", 2, ["grammar", "syntax", "semantics", "translation", "phonetics"], [], "Precision with language — its structure and meaning — underpins all writing."),
      s("professional-practice", "Professional practice", 1, ["deadlines", "revisions", "contracts", "portfolio", "self promotion"], [], "Writing is a profession; deadlines, revision cycles and business sense matter."),
    ],
    [
      q("wl-clarity", "writing-craft", "A technical document is accurate but unreadable. What is the correct revision priority?", ["Add more jargon", "Simplify structure and sentences for the reader's level while preserving accuracy", "Shorten randomly", "Add citations everywhere"], 1, "Clarity serves the reader; accuracy without readability fails its purpose."),
      q("wl-fact", "research-synthesis", "A source contradicts your other sources on a key fact. What should you do?", ["Use the most convenient", "Verify against primary sources, note the discrepancy honestly, or omit the contested claim", "Average the numbers", "Cite all three"], 1, "Journalistic and technical integrity demands verification; contradictions are flagged, not smoothed over."),
      q("wl-voice", "audience-voice", "Your writing sounds clever but clients say it's 'too much'. What is wrong?", ["Nothing; they're wrong", "The voice serves the writer, not the reader — rewrite for the audience's needs and level", "Add more adjectives", "Shorten paragraphs only"], 1, "Professional writing is reader-centred; voice is chosen for the audience."),
    ],
    [
      p("Style imitation exercise", "Beginner", ["writing-craft", "genre-mastery"], "Rewrite a paragraph in three different voices (formal, casual, technical) and compare. Practises craft; needs a sample text. Outcome: three versions with notes."),
      p("Research memo", "Beginner", ["research-synthesis", "writing-craft"], "Research one topic and write a one-page factual memo with sources. Practises research writing; needs web access. Outcome: a sourced memo."),
      p("Flash fiction piece", "Intermediate", ["genre-mastery", "audience-voice"], "Write a 500-word flash fiction with complete arc and emotional truth. Practises fiction craft; needs time. Outcome: a finished piece."),
      p("Technical documentation", "Intermediate", ["genre-mastery", "language-mastery", "writing-craft"], "Write a complete how-to guide for a process with steps, examples and troubleshooting. Practises technical writing; needs a process. Outcome: publishable documentation."),
      p("Portfolio of three pieces", "Expert", ["writing-craft", "genre-mastery", "professional-practice"], "Produce three portfolio pieces in different genres showing range and polish. Practises professional portfolio; needs time. Outcome: a portfolio ready for clients."),
      p("Editing critique", "Expert", ["writing-craft", "audience-voice", "genre-mastery"], "Edit a peer's 1000-word piece line-by-line and write a structured critique. Practises editing craft; needs a partner. Outcome: an edited manuscript plus critique."),
    ],
  ),

  "telecommunications": prof(
    [
      s("network-fundamentals", "Network fundamentals", 3, ["networking", "tcp/ip", "topology", "routing", "switching", "osi model"], [], "Telecom is applied networking; every role rests on understanding how signals and data move."),
      s("rf-wireless", "RF and wireless systems", 3, ["rf", "wireless", "4g", "5g", "lte", "frequency", "signal propagation"], [], "Wireless careers are built on radio-frequency physics and standards."),
      s("telecom-protocols", "Telecom protocols and standards", 2, ["protocols", "3gpp", "sip", "signalling", "standards", "gsm"], [], "Interoperability depends on shared protocols; engineers must speak the standards."),
      s("network-planning", "Network planning and optimisation", 2, ["planning", "capacity", "coverage", "optimization", "dimensioning", "kpi"], [], "Network quality is designed, not accidental; planning balances coverage, capacity and cost."),
      s("noc-operations", "NOC operations and troubleshooting", 2, ["noc", "troubleshooting", "alarms", "incident management", "service assurance"], [], "Networks fail constantly; operations is structured detection, diagnosis and restoration."),
      s("systems-engineering", "Systems and engineering tools", 1, ["tools", "simulation", "documentation", "project management", "testing"], [], "Engineering work runs on tools, simulation and rigorous documentation."),
    ],
    [
      q("tl-coverage", "network-planning", "A new cell site has coverage but poor indoor penetration. What should the planner check first?", ["The tower colour", "Frequency band, transmit power, antenna tilt and building materials before blaming the site", "Add more towers everywhere", "Ignore indoor coverage"], 1, "Coverage problems are diagnosed through RF parameters and environment, not guesswork."),
      q("tl-outage", "noc-operations", "A district reports dropped calls and slow data simultaneously. What is the likely shared cause?", ["Customer devices", "A backhaul or core network fault — check alarms and transport links before dispatching field teams", "The weather", "User error"], 1, "Correlated symptoms point to shared infrastructure; alarms and topology reveal the fault domain."),
      q("tl-standard", "telecom-protocols", "Two vendors' equipment won't interoperate on a new feature. What is the root cause to investigate?", ["Bad luck", "Protocol/standards compliance — 3GPP conformance and implementation-specific deviations", "Too many users", "Old cables only"], 1, "Interoperability failures are usually standards or implementation mismatches; conformance testing proves it."),
    ],
    [
      p("Network topology diagram", "Beginner", ["network-fundamentals"], "Draw and label a small network: LAN, WAN, router, switch, firewall with traffic flow. Practises fundamentals; needs paper. Outcome: an annotated topology."),
      p("Protocol study note", "Beginner", ["telecom-protocols", "network-fundamentals"], "Write a study note explaining SIP call setup step by step. Practises protocol understanding; needs references. Outcome: a clear protocol explanation."),
      p("Coverage analysis exercise", "Intermediate", ["rf-wireless", "network-planning"], "Given a site scenario, analyse coverage/capacity trade-offs and recommend parameters. Practises RF planning; needs scenario data. Outcome: an analysis memo."),
      p("Troubleshooting runbook", "Intermediate", ["noc-operations", "network-fundamentals"], "Write a runbook for diagnosing a 'no service' complaint from customer to core. Practises operations; needs network knowledge. Outcome: a diagnostic runbook."),
      p("5G use-case analysis", "Expert", ["rf-wireless", "telecom-protocols", "network-planning"], "Analyse a 5G deployment use case (factory, stadium, smart city): requirements, architecture and challenges. Practises system design; needs the use case. Outcome: a technical analysis."),
      p("Network optimisation study", "Expert", ["network-planning", "noc-operations", "rf-wireless"], "Optimise a simulated network's KPIs (drop rate, throughput, coverage) with parameter changes. Practises optimisation; needs simulation data. Outcome: an optimisation report."),
    ],
  ),

  "retail-commerce": prof(
    [
      s("retail-operations", "Retail operations", 3, ["retail", "store operations", "merchandising", "inventory", "pos", "visual merchandising"], [], "Retail succeeds on tight operations: stock, staff, presentation and service."),
      s("ecommerce-digital", "E-commerce and digital retail", 3, ["ecommerce", "online store", "marketplace", "seo retail", "conversion", "digital marketing"], [], "Online retail runs on digital storefronts, traffic and conversion optimisation."),
      s("category-management", "Category and assortment management", 2, ["category", "assortment", "pricing", "margin", "supplier", "range"], [], "Category decisions determine what sells, at what margin and from whom."),
      s("customer-experience", "Customer experience", 2, ["cx", "service", "returns", "loyalty", "complaints", "personalisation"], [], "Retail is judged on the shopping experience, not just the product."),
      s("data-merchandising", "Data and merchandising analytics", 2, ["sales data", "analytics", "sell-through", "forecast", "dashboard"], ["excel-help", "power-bi"], "Merchandising decisions run on sell-through, margin and trend data."),
      s("team-floor", "Team and floor management", 1, ["staff", "scheduling", "training", "sales floor", "coaching"], [], "Retail floors run on people; scheduling and coaching drive daily sales."),
    ],
    [
      q("rc-stock", "retail-operations", "A fast-moving SKU shows rising stockouts despite healthy sales. What should the category manager check first?", ["The display colour", "Reorder point, supplier lead time and safety stock vs actual demand pattern", "Raise prices", "Stop promoting it"], 1, "Stockouts are an inventory policy failure; check reorder parameters against real demand."),
      q("rc-conversion", "ecommerce-digital", "An online store gets traffic but low conversion. What is the first diagnostic?", ["Buy more ads", "Funnel analysis: where do visitors drop — product page, price, checkout or trust signals?", "Change the logo", "Add more products"], 1, "Conversion problems are funnel problems; diagnose the drop-off point before spending on traffic."),
      q("rc-margin", "category-management", "A category's revenue is up but margin is down. What explains this and what do you review?", ["It's fine", "Discounting, mix shift to lower-margin items, or supplier cost increases — review promo depth, mix and cost terms", "Raise all prices", "Fire staff"], 1, "Revenue growth with margin decline signals promotional or mix problems needing commercial review."),
    ],
    [
      p("Planogram exercise", "Beginner", ["retail-operations", "category-management"], "Design a shelf planogram for a category: facings, eye-level placement and signage logic. Practises merchandising; needs a category. Outcome: a planogram."),
      p("Sales dashboard", "Beginner", ["data-merchandising", "retail-operations"], "Build a simple dashboard tracking daily sales, stock and top items for a store. Practises retail analytics; needs sales data. Outcome: a dashboard."),
      p("E-commerce listing audit", "Intermediate", ["ecommerce-digital", "category-management"], "Audit 10 product listings for title, images, price competitiveness and SEO. Practises digital merchandising; needs a storefront. Outcome: an audit report."),
      p("Promotional plan", "Intermediate", ["category-management", "customer-experience"], "Design a week-long promotion: mechanics, margin impact, traffic plan and measurement. Practises promo planning; needs category data. Outcome: a promo plan."),
      p("Customer journey map", "Expert", ["customer-experience", "ecommerce-digital", "retail-operations"], "Map an omnichannel customer journey identifying friction and delight points. Practises CX design; needs customer research. Outcome: a journey map with fixes."),
      p("Category review", "Expert", ["category-management", "data-merchandising", "retail-operations"], "Run a quarterly category review: sales, margin, stock, competition and recommendations. Practises commercial management; needs data. Outcome: a review deck."),
    ],
  ),

  "real-estate": prof(
    [
      s("property-market", "Property market knowledge", 3, ["real estate", "property", "market", "locations", "appreciation", "rera"], [], "Property value is location, legality and timing — market knowledge is the foundation."),
      s("transactions-legal", "Transactions and legal documentation", 3, ["sale deed", "registration", "title", "agreement", "encumbrance", "legal due diligence"], [], "Property deals live or die on legal clarity; title defects are expensive."),
      s("valuation-finance", "Valuation and financing", 2, ["valuation", "pricing", "home loan", "emi", "stamp duty", "registration charges"], ["excel-help"], "Pricing and financing decisions determine deal viability for both sides."),
      s("property-management", "Property management", 2, ["tenants", "maintenance", "rent", "facilities", "vendor management"], [], "Managed property requires systematic operations, not reactive fixing."),
      s("development-projects", "Development and projects", 2, ["development", "construction", "approvals", "project management", "launch"], [], "Development is regulated project execution from land to handover."),
      s("client-advisory", "Client advisory and negotiation", 1, ["advisory", "negotiation", "communication", "trust", "ethics"], [], "Real estate is a trust business; honest advisory builds reputation."),
    ],
    [
      q("re-title", "transactions-legal", "A property has an old unresolved dispute in its title history. What is correct?", ["Ignore it; price will adjust", "Flag it in due diligence, verify with legal opinion and walk away or renegotiate with disclosure", "Hide it from buyer", "Rush registration"], 1, "Title defects must be surfaced through legal due diligence; concealing them creates liability."),
      q("re-pricing", "valuation-finance", "A seller's expected price is 20% above comparable sales. What is honest advice?", ["Agree to inflate documentation", "Present comparables and market data, explain realistic pricing and let the seller decide", "Refuse to engage", "Promise a higher price"], 1, "Honest pricing advice protects the client's actual interest, not their wishful thinking."),
      q("re-management", "property-management", "A tenant reports a leak for the third time and the landlord keeps postponing repair. What should the manager do?", ["Postpone again", "Escalate to landlord with cost-of-delay analysis, arrange repair and document — habitability issues have legal implications", "Evict immediately", "Ignore complaints"], 1, "Repeated unresolved habitability issues create legal exposure; documented escalation protects all parties."),
    ],
    [
      p("Location analysis", "Beginner", ["property-market"], "Analyse a locality: connectivity, amenities, price trends and demand drivers. Practises market research; needs locality data. Outcome: a location brief."),
      p("Deal checklist", "Beginner", ["transactions-legal"], "Build a document checklist for a property purchase: title, approvals, dues, registration. Practises transaction process; needs a deal scenario. Outcome: a checklist."),
      p("EMI and affordability calc", "Intermediate", ["valuation-finance"], "Compute EMI, total cost and affordability for a sample home loan across tenures. Practises financial analysis; needs loan rates. Outcome: a cost comparison."),
      p("Tenant agreement review", "Intermediate", ["property-management", "transactions-legal"], "Review a rental agreement for missing clauses: deposit, maintenance, termination, notices. Practises legal review; needs an agreement. Outcome: an annotated review."),
      p("Investment memo", "Expert", ["property-market", "valuation-finance", "client-advisory"], "Write an investment memo for a property: location thesis, risks, returns and exit strategy. Practises investment analysis; needs market data. Outcome: a memo."),
      p("Development feasibility", "Expert", ["development-projects", "property-market", "valuation-finance"], "Assess feasibility of a small development: land cost, approvals, construction, sales realization. Practises project evaluation; needs project data. Outcome: a feasibility report."),
    ],
  ),

  "maritime-shipping": prof(
    [
      s("nautical-fundamentals", "Nautical fundamentals", 3, ["navigation", "seamanship", "maritime rules", "charts", "colregs", "watchkeeping"], [], "Ships operate under international maritime law; navigation and COLREGs are non-negotiable."),
      s("ship-systems", "Ship systems and engineering", 3, ["engines", "propulsion", "electrical", "auxiliary", "maintenance", "stability"], [], "Vessels are complex machines; understanding systems is essential for safety."),
      s("cargo-operations", "Cargo and port operations", 2, ["cargo", "containers", "loading", "documentation", "ports", "bill of lading"], [], "Maritime commerce runs on correct cargo handling and documentation."),
      s("safety-sea", "Safety at sea", 2, ["safety", "emergency", "lifeboat", "fire", "piracy", "drills"], [], "The sea is unforgiving; safety drills and procedures save lives."),
      s("maritime-law", "Maritime law and documentation", 2, ["maritime law", "contracts", "charter party", "insurance", "compliance", "flag state"], [], "Shipping is a legal enterprise; documentation errors create disputes."),
      s("logistics-planning", "Logistics and voyage planning", 1, ["voyage planning", "routing", "scheduling", "freight", "coordination"], [], "Efficient voyages balance safety, weather, port schedules and cost."),
    ],
    [
      q("ms-colregs", "nautical-fundamentals", "Another vessel approaches head-on in a narrow channel. What does COLREGs require?", ["Speed up and pass first", "Both vessels alter to starboard and pass port-to-port if safe", "Cross ahead", "Sound five short blasts and ignore"], 1, "COLREGs Rule 14: head-on situations require both vessels to alter to starboard."),
      q("ms-stability", "ship-systems", "A vessel lists noticeably after loading. What must be verified before departure?", ["The paint colour", "Stability calculations, freeboard, GM and cargo securing against the load plan", "Engine horsepower only", "Crew morale"], 1, "Stability is calculated, not guessed; improper loading can capsize a vessel."),
      q("ms-docs", "maritime-law", "A bill of lading shows a discrepancy between shipped and received cargo. What is the correct action?", ["Sign clean anyway", "Note the discrepancy on the document, investigate with the terminal and follow the claims process", "Ignore it; cargo is insured", "Blame the crew"], 1, "Document discrepancies protect all parties; clean bills for damaged cargo create uninsurable losses."),
    ],
    [
      p("Chart work exercise", "Beginner", ["nautical-fundamentals"], "Plot a simple coastal passage on a chart: waypoints, courses and hazards. Practises navigation; needs charts or simulation. Outcome: a plotted passage."),
      p("Ship familiarisation", "Beginner", ["ship-systems"], "Create a labelled diagram of a ship's main systems: propulsion, steering, electrical, auxiliary. Practises systems knowledge; needs references. Outcome: a system diagram."),
      p("Cargo stowage plan", "Intermediate", ["cargo-operations", "ship-systems"], "Plan cargo stowage for a mixed load considering weight distribution and access. Practises cargo operations; needs cargo data. Outcome: a stowage plan."),
      p("Emergency drill scenario", "Intermediate", ["safety-sea"], "Walk through an engine-room fire scenario: detection, alarm, muster, firefighting boundaries. Practises emergency response; needs the scenario. Outcome: a drill evaluation."),
      p("Voyage planning exercise", "Expert", ["logistics-planning", "nautical-fundamentals", "maritime-law"], "Plan a commercial voyage: route, ports, weather windows, documentation and cost. Practises voyage planning; needs voyage data. Outcome: a voyage plan."),
      p("Charter party review", "Expert", ["maritime-law", "cargo-operations", "logistics-planning"], "Review a sample charter party for problematic clauses and draft amendments. Practises maritime contracting; needs a sample. Outcome: an annotated review."),
    ],
  ),

  "events-live": prof(
    [
      s("event-planning", "Event planning and logistics", 3, ["planning", "logistics", "timelines", "vendors", "budget", "run of show"], [], "Events are logistics executed in real time; one missed detail is a visible failure."),
      s("production-technical", "Production and technical execution", 3, ["sound", "lighting", "staging", "av", "rigging", "power"], [], "Live production is technical theatre; equipment and safety must be perfect."),
      s("creative-production", "Creative production", 2, ["concept", "design", "experience", "entertainment", "content", "theming"], [], "Memorable events are designed experiences, not just logistics."),
      s("vendor-management", "Vendor and stakeholder management", 2, ["vendors", "contracts", "negotiation", "talent", "stakeholders"], [], "Events succeed through coordinated suppliers, talent and clients."),
      s("safety-compliance", "Safety and compliance", 2, ["safety", "permits", "crowd control", "insurance", "regulations"], [], "Live events carry real safety and legal obligations."),
      s("live-operations", "Live operations and show-calling", 1, ["show calling", "cues", "communication", "rehearsal", "contingency"], [], "Live shows run on cues, communication and prepared contingencies."),
    ],
    [
      q("ev-power", "production-technical", "A concert's power demand exceeds the venue's supply mid-setup. What is correct?", ["Plug everything anyway", "Recalculate load, redistribute circuits, add generators or drop non-essential elements per the production plan", "Tell artists to perform acoustically", "Cancel silently"], 1, "Power management is planned engineering; overload risks equipment and safety."),
      q("ev-crowd", "safety-compliance", "Expected attendance doubles 48 hours before an event. What must be reviewed?", ["Only the ticket price", "Capacity limits, exits, security staffing, medical cover and permit conditions — then communicate changes", "The catering menu", "Nothing; more people is good"], 1, "Crowd safety scales with attendance; permits and safety plans must be revisited when numbers change."),
      q("ev-run", "live-operations", "A headline act is 30 minutes late and the schedule is cascading. What does the stage manager do?", ["Wait silently", "Communicate revised timings, adjust cues and briefs downstream acts, protect the headline slot", "Cut the opener entirely without telling anyone", "Extend the headliner"], 1, "Live operations is managed through communication and controlled adjustment of the run of show."),
    ],
    [
      p("Event budget", "Beginner", ["event-planning"], "Build a detailed budget for a small event: venue, catering, AV, marketing and contingency. Practises budgeting; needs an event concept. Outcome: a budget sheet."),
      p("Run of show", "Beginner", ["event-planning", "live-operations"], "Write a minute-by-minute run of show for a 2-hour event including load-in, show and strike. Practises show documentation; needs an event. Outcome: a run of show."),
      p("Vendor comparison", "Intermediate", ["vendor-management", "event-planning"], "Evaluate three vendors for an event service: cost, capability, references and terms. Practises procurement; needs quotes. Outcome: a comparison matrix."),
      p("Safety plan", "Intermediate", ["safety-compliance", "production-technical"], "Write an event safety plan: hazards, exits, medical, security and emergency procedures. Practises safety planning; needs venue details. Outcome: a safety plan."),
      p("Event concept pitch", "Expert", ["creative-production", "event-planning", "vendor-management"], "Design and pitch a complete event concept: theme, experience design, logistics and budget. Practises creative production; needs a client or self-project. Outcome: a pitch deck."),
      p("Live show operation", "Expert", ["live-operations", "production-technical", "safety-compliance"], "Produce a small live show end-to-end: schedule, technical plan, safety and show calling. Practises live production; needs a venue and acts. Outcome: a delivered show."),
    ],
  ),

  "culinary-arts": prof(
    [
      s("culinary-technique", "Culinary technique", 3, ["cooking", "knife skills", "heat control", "plating", "sauce", "baking"], [], "Cooking is technique plus timing; fundamentals separate professionals from enthusiasts."),
      s("food-science", "Food science and safety", 3, ["food science", "safety", "haccp", "nutrition", "preservation", "allergens"], [], "Safe, consistent food requires science: temperatures, pathogens and preservation."),
      s("menu-development", "Menu and recipe development", 2, ["menu", "recipe", "costing", "flavour", "trends", "dietary"], [], "Menus are engineered products balancing taste, cost, margin and trends."),
      s("kitchen-operations", "Kitchen operations", 2, ["kitchen", "mise en place", "line", "scheduling", "inventory", "hygiene"], [], "Professional kitchens are precision operations; prep and flow decide output."),
      s("flavour-profile", "Flavour and sensory", 2, ["flavour", "taste", "aroma", "texture", "balance", "seasoning"], [], "Great food is balanced flavour; understanding taste components guides seasoning."),
      s("hospitality-service", "Hospitality and service", 1, ["service", "guest experience", "presentation", "teamwork", "standards"], [], "Culinary careers extend to service; the plate is part of the guest experience."),
    ],
    [
      q("ca-temperature", "food-science", "Chicken needs to reach a safe internal temperature. What do you do?", ["Judge by colour", "Use a calibrated thermometer to the required safe temperature and hold it correctly", "Cook it longer blindly", "Serve it pink"], 1, "Safe cooking is measured, not guessed; colour is unreliable, temperature is not."),
      q("ca-costing", "menu-development", "A dish's food cost is 42% of price, above the 30% target. What do you review?", ["Nothing; it's fine", "Portion sizes, ingredient costs, waste and menu price — then adjust recipe or price", "Serve smaller portions silently", "Remove the dish"], 1, "Food cost is engineered through portioning, sourcing and pricing decisions."),
      q("ca-allergen", "food-science", "A guest declares a severe nut allergy. What must the kitchen do?", ["Cook normally and warn", "Verify ingredients, prevent cross-contact, flag the order clearly and communicate with the guest", "Use nuts but pick them out", "Ignore minor traces"], 1, "Allergen management is a safety protocol: verification, prevention and communication."),
    ],
    [
      p("Knife skills practice", "Beginner", ["culinary-technique"], "Practice julienne, brunoise and chiffonade cuts on vegetables, timing each. Practises knife fundamentals; needs a chef's knife and vegetables. Outcome: a cutting practice log."),
      p("Recipe costing", "Beginner", ["menu-development", "kitchen-operations"], "Cost a recipe end-to-end: ingredients, labour, packaging and target margin. Practises food costing; needs a recipe. Outcome: a costed recipe."),
      p("Three-course menu", "Intermediate", ["menu-development", "culinary-technique", "flavour-profile"], "Design and execute a three-course menu with balanced flavours and textures. Practises menu development; needs ingredients and kitchen. Outcome: a plated menu."),
      p("Food safety audit", "Intermediate", ["food-science", "kitchen-operations"], "Audit a kitchen for HACCP compliance: temperatures, storage, hygiene and cross-contamination. Practises food safety; needs a kitchen or checklist. Outcome: an audit report."),
      p("Signature dish development", "Expert", ["menu-development", "flavour-profile", "culinary-technique"], "Develop a signature dish through iteration: flavour balance, plating and cost control. Practises creative development; needs kitchen access. Outcome: a signature recipe."),
      p("Kitchen operations plan", "Expert", ["kitchen-operations", "menu-development", "hospitality-service"], "Design a small kitchen's operations: mise en place, line setup, scheduling and quality control. Practises operations; needs a menu and space. Outcome: an operations plan."),
    ],
  ),

  "animal-welfare-care": prof(
    [
      s("animal-care", "Animal care fundamentals", 3, ["animal care", "handling", "husbandry", "nutrition", "health basics", "welfare"], [], "Animal care demands species-specific knowledge and gentle, correct handling."),
      s("behaviour-understanding", "Animal behaviour", 3, ["behaviour", "body language", "stress", "socialisation", "species behaviour"], [], "Behaviour is communication; reading it prevents bites, stress and failed training."),
      s("training-methods", "Training methods", 2, ["training", "positive reinforcement", "obedience", "conditioning", "commands"], [], "Modern training is science-based: reward-based methods produce reliable, humane results."),
      s("welfare-ethics", "Welfare and ethics", 2, ["welfare", "ethics", "suffering", "five freedoms", "responsible ownership"], [], "Animal welfare is both ethics and law; prevention of suffering is the standard."),
      s("business-animal-care", "Animal care business", 2, ["grooming", "boarding", "pricing", "clients", "scheduling", "hygiene"], [], "Pet services are small businesses requiring hygiene standards and client trust."),
      s("health-awareness", "Animal health awareness", 1, ["health", "vaccination", "parasites", "first aid", "veterinary referral"], [], "Caregivers must recognise illness early and know when veterinary care is needed."),
    ],
    [
      q("aw-behaviour", "behaviour-understanding", "A dog growls and shows whale eye when approached. What is the correct response?", ["Grab it anyway", "Give space, avoid forcing interaction and identify the trigger — growling is communication not aggression", "Punish the growl", "Ignore it completely"], 1, "Growling is a warning system; punishing it suppresses the warning and can lead to bites."),
      q("aw-training", "training-methods", "A dog pulls on leash and ignores 'heel'. What training approach is correct?", ["Tighten the choke chain", "Use positive reinforcement: reward loose-leash walking and eye contact, ignore pulling", "Yell at it", "Give up walking"], 1, "Reward-based training builds reliable behaviour without damaging trust."),
      q("aw-health", "health-awareness", "A cat hasn't eaten for 24 hours but seems otherwise normal. What should you do?", ["Wait a week", "Monitor closely, check for other symptoms and contact a vet if it persists beyond 24-48 hours — appetite loss can signal illness", "Force feed immediately", "Assume it's fine"], 1, "Appetite changes are early illness indicators; early veterinary assessment prevents deterioration."),
    ],
    [
      p("Species behaviour study", "Beginner", ["behaviour-understanding"], "Study one species (dog, cat, rabbit) and document its body language signals. Practises behaviour reading; needs references. Outcome: a behaviour guide."),
      p("Handling practice", "Beginner", ["animal-care"], "Learn correct handling techniques for your target species and practice with a willing animal. Practises safe handling; needs an animal. Outcome: a handling log."),
      p("Training plan", "Intermediate", ["training-methods", "behaviour-understanding"], "Write a 4-week positive-reinforcement training plan for a common issue (pulling, jumping, crate). Practises training design; needs an animal and issue. Outcome: a training plan."),
      p("Grooming service plan", "Intermediate", ["business-animal-care", "animal-care"], "Design a grooming service: breed-specific needs, tools, pricing, hygiene protocol. Practises service design; needs breed knowledge. Outcome: a service plan."),
      p("Welfare assessment", "Expert", ["welfare-ethics", "animal-care", "health-awareness"], "Assess a real or simulated animal's welfare using the Five Freedoms and write recommendations. Practises welfare assessment; needs an animal or case. Outcome: a welfare report."),
      p("Small business plan", "Expert", ["business-animal-care", "welfare-ethics", "behaviour-understanding"], "Write a business plan for a pet care service: services, pricing, hygiene, insurance, marketing. Practises business planning; needs market research. Outcome: a business plan."),
    ],
  ),
};
