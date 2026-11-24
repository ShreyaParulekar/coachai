import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "clinical-psychology": prof(
    [
      s("psychopathology", "Psychopathology and assessment", 3, ["psychopathology", "diagnosis", "assessment", "dsm", "mental disorders"], [], "Accurate assessment prevents misdiagnosis and guides treatment."),
      s("therapy", "Therapeutic approaches", 3, ["therapy", "cbt", "psychotherapy", "counselling", "interventions"], [], "Treatment skill is the craft of psychology practice."),
      s("empathy", "Empathy and rapport", 3, ["empathy", "rapport", "listening", "alliance", "communication"], [], "Therapeutic change happens through the relationship."),
      s("ethics-psych", "Ethics and boundaries", 2, ["ethics", "boundaries", "confidentiality", "informed consent", "professional standards"], [], "Boundaries protect both client and practitioner."),
      s("crisis", "Crisis intervention", 2, ["crisis", "suicide risk", "self-harm", "emergency", "risk assessment"], [], "Risk assessment and crisis response are safety-critical skills."),
      s("documentation-psych", "Clinical documentation", 1, ["documentation", "notes", "reports", "formulations"], [], "Records support continuity, supervision and accountability."),
    ],
    [
      q("cp-risk", "crisis", "A client mentions suicidal thoughts but denies intent. What is correct?", ["Ignore it", "Take it seriously: assess risk directly, document and follow your safety protocol", "Promise secrecy", "End the session early"], 1, "Direct risk assessment and protocol-following are non-negotiable in mental health."),
      q("cp-boundary", "ethics-psych", "A client invites you to their wedding. What is appropriate?", ["Accept warmly", "Decline politely and explore what the invitation means in therapy", "Accept but bill extra", "Tell colleagues"], 1, "Boundary crossings need gentle exploration, not silent acceptance or harsh rejection."),
      q("cp-formulation", "psychopathology", "A client's symptoms fit two diagnoses. What guides your formulation?", ["Pick the first one", "Weigh evidence, context and functional impairment; formulations can hold uncertainty", "Ask the client to choose", "Avoid formulating"], 1, "Good formulation tolerates uncertainty and prioritises what helps treatment."),
    ],
    [
      p("Intake assessment practice", "Beginner", ["psychopathology", "documentation-psych"], "Conduct and document a structured intake assessment on a training case. Practises assessment; needs a case scenario. Outcome: a complete, ethical intake record."),
      p("Active listening drill", "Beginner", ["empathy", "therapy"], "Practise reflective listening and summarising with a partner across difficult topics. Practises core counselling skill; needs a partner. Outcome: noticeably deeper listening."),
      p("Case formulation", "Intermediate", ["psychopathology", "therapy", "documentation-psych"], "Write a full biopsychosocial formulation for a complex case. Practises clinical reasoning; needs a case. Outcome: a formulation a supervisor would endorse."),
      p("CBT thought record", "Intermediate", ["therapy", "empathy"], "Run a thought-record exercise with a client or training case through a full CBT cycle. Practises structured therapy; needs a worksheet. Outcome: a completed, reviewed cycle."),
      p("Crisis role-play", "Expert", ["crisis", "empathy", "ethics-psych"], "Role-play a crisis intervention with a trainer, including risk assessment and escalation. Practises safety-critical skills; needs supervision. Outcome: demonstrated crisis competence."),
      p("Outcomes measurement project", "Expert", ["therapy", "documentation-psych", "psychopathology"], "Implement routine outcome measurement in your practice and analyse what it reveals. Practises evidence-based practice; needs clients and consent. Outcome: outcome data guiding care."),
    ],
  ),

  "applied-psychology": prof(
    [
      s("organisational-behaviour", "Organisational behaviour", 3, ["organisational behaviour", "motivation", "teams", "leadership", "culture"], [], "Applied psychology explains how people behave at work."),
      s("assessment-psych", "Psychometric assessment", 3, ["psychometrics", "assessments", "tests", "validation", "selection"], [], "Assessment without validity is astrology; psychometrics demands rigour."),
      s("research-methods-psych", "Research methods", 2, ["research methods", "statistics", "surveys", "experiments"], ["khan-stats"], "Organisational claims need evidence."),
      s("intervention-design", "Intervention design", 2, ["interventions", "training", "wellbeing programmes", "change management"], [], "Psychologists design and evaluate programmes that change behaviour."),
      s("data-communication", "Data communication", 2, ["data", "reporting", "presentation", "stakeholders"], [], "Findings must reach decision-makers clearly."),
      s("ethics-applied", "Ethics and confidentiality", 2, ["ethics", "confidentiality", "consent", "data protection"], [], "Employee data and wellbeing research carry strict obligations."),
    ],
    [
      q("ap-selection", "assessment-psych", "A company wants a personality test for hiring with no validation study. What do you advise?", ["Use it anyway", "Do not use unvalidated tools for high-stakes decisions; validate or choose properly", "Use it secretly", "Blame the vendor"], 1, "High-stakes decisions require validated instruments; unvalidated tests can discriminate."),
      q("ap-survey", "research-methods-psych", "An engagement survey gets 12% response. What is the problem?", ["Nothing", "Non-response bias: results may not represent the workforce", "Too many questions only", "Survey is too long"], 1, "Low response threatens representativeness; check who is missing."),
      q("ap-intervention", "intervention-design", "A wellbeing programme is popular but no outcomes were measured. What is missing?", ["Nothing; popularity is enough", "Evaluation: baseline, measures and follow-up to know if it works", "More posters", "A bigger budget"], 1, "Unmeasured programmes are guesses; evaluation separates activity from impact."),
    ],
    [
      p("Engagement survey analysis", "Beginner", ["research-methods-psych", "data-communication"], "Design and analyse a small engagement or climate survey for a team. Practises survey methods; needs a tool and respondents. Outcome: findings with recommendations."),
      p("Team effectiveness diagnostic", "Beginner", ["organisational-behaviour", "assessment-psych"], "Facilitate a team diagnostic covering roles, conflict and goals. Practises applied OD; needs a team. Outcome: a team action plan."),
      p("Selection assessment review", "Intermediate", ["assessment-psych", "ethics-applied"], "Review a hiring process's assessments for validity, bias and candidate experience. Practises audit work; needs process access. Outcome: a fairness review."),
      p("Wellbeing programme evaluation", "Intermediate", ["intervention-design", "research-methods-psych"], "Evaluate a workplace wellbeing initiative with pre/post measures. Practises programme evaluation; needs participation. Outcome: evidence of what works."),
      p("Leadership development programme", "Expert", ["intervention-design", "organisational-behaviour", "data-communication"], "Design and evaluate a leadership development programme for a client organisation. Practises OD consulting; needs a client. Outcome: a measured programme."),
      p("Organisational research study", "Expert", ["research-methods-psych", "assessment-psych", "ethics-applied"], "Conduct a rigorous organisational study: hypothesis, design, analysis, report. Practises research consultancy; needs ethics approval. Outcome: a decision-grade study."),
    ],
  ),

  "psychology-research": prof(
    [
      s("experimental-psych", "Experimental psychology", 3, ["experiments", "cognitive psychology", "perception", "memory", "learning"], [], "Cognitive science advances through controlled experiments."),
      s("statistics-psych", "Statistics", 3, ["statistics", "anova", "regression", "bayesian", "power analysis"], ["khan-stats"], "Psychological claims live or die by statistical rigour."),
      s("neuroscience", "Neuroscience foundations", 2, ["neuroscience", "brain", "neuroimaging", "physiology"], [], "Mind and brain connect; neuroscience informs psychological models."),
      s("literature-psych", "Literature and writing", 2, ["literature", "writing", "papers", "review"], [], "Research positions itself through the literature."),
      s("research-ethics", "Research ethics", 2, ["ethics", "consent", "deception", "data protection", "irb"], [], "Human-subject research carries strict ethical obligations."),
      s("open-science", "Open science practices", 1, ["open science", "preprints", "replication", "data sharing"], [], "Psychology's replication crisis makes openness a methodological virtue."),
    ],
    [
      q("pr-power", "statistics-psych", "A study finds p=0.04 with 20 participants. What concerns you?", ["Nothing; it's significant", "Low power and effect size; the result may not replicate", "Too many participants", "Wrong journal"], 1, "Small samples produce fragile 'significant' results; power analysis comes first."),
      q("pr-deception", "research-ethics", "Your experiment requires misleading participants about its purpose. What must you do?", ["Deceive freely", "Seek ethics approval, minimise harm and debrief fully afterwards", "Skip debriefing", "Tell them anyway"], 1, "Deception in research requires approval, justification and mandatory debriefing."),
      q("pr-replication", "open-science", "You cannot replicate a famous finding. What is the scientifically honest move?", ["Hide it", "Report the replication attempt with methods and discuss implications openly", "Change the data", "Abandon psychology"], 1, "Failed replications are valuable science; hiding them corrupts the literature."),
    ],
    [
      p("Replication study", "Beginner", ["experimental-psych", "statistics-psych"], "Replicate a classic psychology experiment and compare results. Practises methods; needs participants or online tools. Outcome: a replication report."),
      p("Survey dataset analysis", "Beginner", ["statistics-psych", "experimental-psych"], "Analyse a public psychology dataset: descriptives, tests, visualisation. Practises statistics; needs Python/R. Outcome: a reproducible analysis."),
      p("Literature review", "Intermediate", ["literature-psych", "experimental-psych"], "Survey 30 papers on a topic and write a critical review identifying gaps. Practises scholarship; needs library access. Outcome: a review chapter draft."),
      p("Experiment design", "Intermediate", ["experimental-psych", "statistics-psych", "research-ethics"], "Design a full experiment: hypothesis, conditions, power analysis, ethics plan. Practises design; needs a topic. Outcome: an ethics-submittable protocol."),
      p("Registered report submission", "Expert", ["experimental-psych", "statistics-psych", "open-science"], "Write and submit a registered report: pre-registered hypotheses, methods and analysis plan. Practises open science; needs a venue. Outcome: an in-principle-accepted study."),
      p("Dissertation project", "Expert", ["experimental-psych", "statistics-psych", "literature-psych", "research-ethics"], "Execute an independent research project from question to thesis. Practises research autonomy; needs supervision. Outcome: a thesis-grade study."),
    ],
  ),
};
