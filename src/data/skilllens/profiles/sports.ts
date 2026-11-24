import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "athletic-performance": prof(
    [
      s("exercise-science", "Exercise science and physiology", 3, ["exercise physiology", "biomechanics", "adaptation", "energy systems", "training theory"], [], "Programming without physiology is guessing; adaptation follows stress, recovery and specificity."),
      s("programming-design", "Training programme design", 3, ["programming", "periodization", "progression", "program design", "deload"], [], "A programme is a sequence of stresses; structure decides whether athletes improve or break."),
      s("assessment-testing", "Assessment and testing", 2, ["fitness testing", "assessment", "benchmarks", "gps", "movement screening"], [], "You cannot programme what you do not measure; tests anchor every decision."),
      s("recovery-nutrition", "Recovery and sports nutrition", 2, ["recovery", "sleep", "nutrition", "hydration", "deload"], [], "Adaptation happens in recovery; ignoring it is the most common coaching error."),
      s("movement-quality", "Movement quality and technique", 2, ["movement", "technique", "mobility", "stability", "corrective exercise"], [], "Clean movement prevents injury and unlocks performance; compensation is a debt."),
      s("coaching-communication", "Coaching communication", 1, ["coaching", "communication", "motivation", "feedback", "psychology"], [], "The best programme fails if the athlete does not execute it; coaching is applied psychology."),
    ],
    [
      q("sp-overtraining", "recovery-nutrition", "An athlete's performance has dropped for two weeks despite increased training. What is the most likely explanation?", ["They need more volume", "Accumulated fatigue/outcome of under-recovery — deload and review sleep and nutrition", "Bad genetics", "The gym is unlucky"], 1, "Performance decline under rising load is the signature of non-functional overreaching."),
      q("sp-program", "programming-design", "A new client can already back squat 100kg. What should week one of their programme emphasise?", ["Maximum weight immediately", "Movement screening, baseline testing and a structured progression — strength is built on assessed movement", "Only cardio", "No testing needed"], 1, "Baseline assessment precedes loading; assuming capacity invites injury."),
      q("sp-technique", "movement-quality", "A lifter's knees cave inward on squats. What is the correct coaching priority?", ["Add more weight to fix it", "Address the movement pattern first: mobility, stability and technique before load", "Ignore it; it is normal", "Switch to machines only"], 1, "Compensation patterns under load become injuries; fix the pattern before adding stress."),
    ],
    [
      p("Fitness assessment battery", "Beginner", ["assessment-testing", "exercise-science"], "Run a basic fitness battery (push-ups, plank, sit-and-reach, resting HR) on yourself or a friend and record results. Practises assessment; needs minimal equipment. Outcome: a baseline score sheet."),
      p("Movement screen video", "Beginner", ["movement-quality", "assessment-testing"], "Film yourself performing squat, hinge and lunge and note three technique observations. Practises movement analysis; needs a phone. Outcome: a self-review with corrections."),
      p("4-week beginner programme", "Intermediate", ["programming-design", "assessment-testing", "recovery-nutrition"], "Write a 4-week programme for a beginner: sessions, progression rules, deload and recovery guidance. Practises programming; needs exercise knowledge. Outcome: a programme a client could follow."),
      p("Nutrition timing plan", "Intermediate", ["recovery-nutrition", "exercise-science"], "Design a simple nutrition and hydration plan around training times for a recreational athlete. Practises applied nutrition; needs their schedule. Outcome: a daily eating/timing guide."),
      p("Periodised macrocycle", "Expert", ["programming-design", "exercise-science", "assessment-testing"], "Design a 12-week macrocycle for an athlete: phases, key sessions, testing points and deloads. Practises advanced programming; needs athlete goals. Outcome: a periodised plan."),
      p("Case study: plateau analysis", "Expert", ["exercise-science", "programming-design", "recovery-nutrition", "coaching-communication"], "Take one client's stalled progress and diagnose: programming, recovery, nutrition or psychology — then prescribe the fix. Practises coaching diagnosis; needs real client data. Outcome: an analysed case study."),
    ],
  ),

  "sports-medicine": prof(
    [
      s("clinical-assessment", "Clinical assessment and diagnosis", 3, ["assessment", "diagnosis", "clinical reasoning", "examination", "special tests"], [], "Sports medicine starts with accurate assessment; wrong diagnosis means wrong treatment."),
      s("injury-management", "Injury management and rehabilitation", 3, ["rehabilitation", "injury", "return to sport", "exercise prescription", "recovery"], [], "Rehab is programmed like training; return-to-sport decisions are evidence-based."),
      s("anatomy-physiology", "Sports anatomy and physiology", 2, ["anatomy", "physiology", "biomechanics", "tissue healing"], [], "You cannot treat what you cannot locate; anatomy is the map of every intervention."),
      s("prevention-screening", "Injury prevention and screening", 2, ["prevention", "screening", "fms", "risk factors", "load management"], [], "Most injuries are preventable; screening and load management are cheaper than rehab."),
      s("emergency-response", "Emergency and acute care", 2, ["emergency", "first aid", "concussion", "fracture", "cpr"], [], "Sideline emergencies are time-critical; hesitation costs careers and lives."),
      s("interdisciplinary-team", "Interdisciplinary team work", 1, ["teamwork", "physio", "doctor", "coach", "athlete communication"], [], "Sports medicine is a team sport; the athlete's outcome depends on aligned professionals."),
    ],
    [
      q("sm-diagnosis", "clinical-assessment", "An athlete has knee pain that worsens on stairs. What is the correct assessment order?", ["Diagnose from the phone call", "History, mechanism of injury, examination and special tests — imaging only if indicated", "Prescribe rest for six weeks", "Google the symptoms"], 1, "Clinical reasoning sequences information; imaging confirms, it does not diagnose first."),
      q("sm-return", "injury-management", "A hamstring strain is 'pain-free' after three weeks. What decides return to sport?", ["The calendar", "Criterion-based milestones: strength, flexibility, sprint mechanics and sport-specific load — not just pain absence", "The athlete's impatience", "A painkiller"], 1, "Pain-free is not function-restored; return follows objective criteria."),
      q("sm-concussion", "emergency-response", "A player takes a head knock, seems fine, and wants to continue. What is correct?", ["Let them play", "Remove from play immediately and follow graduated return-to-play protocol after assessment", "Give them water and send back", "Wait until they feel dizzy"], 1, "Concussion symptoms can be delayed; second-impact risk makes immediate removal mandatory."),
    ],
    [
      p("Injury history intake", "Beginner", ["clinical-assessment", "interdisciplinary-team"], "Conduct a structured injury history interview and write a clinical note. Practises history-taking; needs a willing subject. Outcome: a documented intake."),
      p("Movement screening", "Beginner", ["prevention-screening", "anatomy-physiology"], "Perform a basic movement screen (squat, lunge, shoulder mobility) and flag asymmetries. Practises screening; needs minimal equipment. Outcome: a screening record with flags."),
      p("Rehab programme draft", "Intermediate", ["injury-management", "clinical-assessment"], "Write a 6-week rehab programme for a common injury (e.g., ankle sprain): phases, exercises, criteria to progress. Practises rehab design; needs anatomy knowledge. Outcome: a phased programme."),
      p("Return-to-sport checklist", "Intermediate", ["injury-management", "prevention-screening", "clinical-assessment"], "Create a return-to-sport checklist covering strength, flexibility, power, sport drills and psychological readiness. Practises discharge criteria; needs a sport context. Outcome: a checklist an athlete could sign off."),
      p("Prevention programme for a team", "Expert", ["prevention-screening", "injury-management", "interdisciplinary-team"], "Design an injury-prevention programme for a team/club: screening, load management, warm-up and monitoring. Practises prevention systems; needs team access. Outcome: an implemented programme with metrics."),
      p("Case study: complex injury", "Expert", ["clinical-assessment", "injury-management", "anatomy-physiology"], "Analyse a published or clinical case of a complex sports injury end to end: mechanism, assessment, treatment decisions and outcome. Practises clinical reasoning; needs a case source. Outcome: a case-study write-up."),
    ],
  ),

  "sports-management": prof(
    [
      s("sports-business", "Sports business and finance", 3, ["sports business", "budgets", "sponsorship", "revenue", "contracts"], ["excel-help"], "Sport organisations are businesses; financial literacy decides survival."),
      s("event-operations", "Event operations and logistics", 3, ["events", "logistics", "scheduling", "venue", "operations"], [], "Events are logistics puzzles; one missed detail is a visible failure."),
      s("marketing-sports", "Sports marketing and fan engagement", 2, ["marketing", "fans", "social media", "ticketing", "brand"], [], "Teams sell emotion; marketing converts it into attendance and revenue."),
      s("governance-leadership", "Governance and leadership", 2, ["governance", "leadership", "stakeholders", "boards", "policy"], [], "Sports organisations answer to boards, federations and fans; leadership is stakeholder management."),
      s("athlete-welfare", "Athlete welfare and safeguarding", 2, ["welfare", "safeguarding", "ethics", "inclusion", "child protection"], [], "Athletes are the product and the responsibility; safeguarding failures end organisations."),
      s("data-analytics-sports", "Sports data and analytics", 1, ["analytics", "data", "performance stats", "scouting", "reports"], ["khan-stats", "power-bi"], "Data increasingly drives recruitment, pricing and performance decisions."),
    ],
    [
      q("sm-budget", "sports-business", "A club's sponsorship revenue drops 30% but costs are fixed. What is the responsible action?", ["Ignore it until next season", "Model scenarios, present options to leadership and propose a revised budget with contingency", "Cancel all programmes silently", "Blame the sponsors publicly"], 1, "Financial shortfalls are managed through transparent scenario planning, not denial."),
      q("sm-event", "event-operations", "On event day, the main gate queue is forming 200m long 90 minutes before start. What do you do?", ["Wait for it to resolve", "Activate contingency: open overflow gates, redirect signage, brief staff and communicate to fans", "Cancel the event", "Tell fans to leave"], 1, "Crowd problems are solved with pre-planned contingencies, not improvisation under pressure."),
      q("sm-safeguarding", "athlete-welfare", "A coach is reported for inappropriate messaging to a young athlete. What is the required response?", ["Handle it privately", "Follow the safeguarding policy immediately: report through the designated channel, protect the athlete and document", "Confront the coach yourself", "Wait for proof"], 1, "Safeguarding reports go through formal channels; informal handling creates liability and risk."),
    ],
    [
      p("Club budget draft", "Beginner", ["sports-business", "data-analytics-sports"], "Draft a simple season budget for a small club: income sources, cost categories and break-even attendance. Practises sports finance; needs club context. Outcome: a budget worksheet."),
      p("Event run-sheet", "Beginner", ["event-operations", "marketing-sports"], "Write a minute-by-minute run-sheet for a small sports event: setup, entries, start, results and breakdown. Practises event operations; needs an event concept. Outcome: an operational run-sheet."),
      p("Sponsorship proposal", "Intermediate", ["sports-business", "marketing-sports", "data-analytics-sports"], "Write a sponsorship proposal for a local club: audience data, benefits packages and activation ideas. Practises sponsorship sales; needs club stats. Outcome: a proposal deck."),
      p("Fan engagement plan", "Intermediate", ["marketing-sports", "athlete-welfare"], "Design a fan engagement plan for a team: channels, content calendar, community programmes and metrics. Practises fan marketing; needs a team context. Outcome: a 3-month plan."),
      p("Governance review", "Expert", ["governance-leadership", "sports-business", "athlete-welfare"], "Review a sports organisation's governance: structure, policies, financial oversight and safeguarding — then propose three improvements. Practises governance; needs documents. Outcome: a governance review report."),
      p("Tournament operations plan", "Expert", ["event-operations", "marketing-sports", "sports-business"], "Plan a complete tournament: format, venues, schedule, staffing, budget and risk register. Practises large-event management; needs participants and venue data. Outcome: an operational plan."),
    ],
  ),
};
