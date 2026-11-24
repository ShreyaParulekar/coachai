import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  doctor: prof(
    [
      s("clinical-knowledge", "Clinical knowledge and diagnosis", 3, ["clinical", "diagnosis", "pathology", "medicine", "diseases"], [], "Safe practice starts with accurate assessment and differential diagnosis."),
      s("patient-communication", "Patient communication", 3, ["communication", "counselling", "empathy", "history taking", "consent"], [], "Care is delivered through trust; communication is a clinical skill."),
      s("procedures", "Clinical procedures", 2, ["procedures", "examination", "surgery basics", "injections", "catheterisation"], [], "Hands-on competence must match textbook knowledge."),
      s("pharmacology", "Pharmacology", 2, ["pharmacology", "drugs", "dosage", "side effects", "interactions"], [], "Prescribing safely requires knowing drugs, doses and interactions."),
      s("emergency", "Emergency and acute care", 2, ["emergency", "acls", "bls", "triage", "resuscitation"], [], "Emergencies reward preparation and calm prioritisation."),
      s("documentation", "Clinical documentation", 1, ["documentation", "records", "notes", "prescriptions"], [], "Clear records protect patients and support continuity of care."),
    ],
    [
      q("doc-triage", "emergency", "Three patients arrive at once: chest pain, a broken arm, and fever with confusion. Who first?", ["Broken arm", "Chest pain, then confused febrile patient, then the fracture", "The loudest patient", "Alphabetical order"], 1, "Triage ranks by threat to life: cardiac, then sepsis risk, then stable injuries."),
      q("doc-consent", "patient-communication", "A patient refuses a recommended treatment. What is the correct response?", ["Coerce them", "Explore their concerns, explain risks/benefits and respect informed refusal", "Ignore them and treat anyway", "Discharge immediately"], 1, "Autonomy requires informed consent — including the right to refuse."),
      q("doc-diagnosis", "clinical-knowledge", "A patient has fever, headache and stiff neck. What must be excluded first?", ["Common cold", "Meningitis — a time-critical diagnosis", "Migraine only", "Anxiety"], 1, "Stiff neck plus fever is a red flag for meningitis until proven otherwise."),
    ],
    [
      p("Clinical case write-up", "Beginner", ["clinical-knowledge", "documentation"], "Write a structured case history, examination and differential for a standard presentation. Practises clinical reasoning; needs a textbook and case source. Outcome: a note a consultant would accept."),
      p("History-taking practice", "Beginner", ["patient-communication", "documentation"], "Take and document ten full patient histories with practising patients or simulated cases. Practises communication and recording; needs practice partners. Outcome: fluent, organised histories."),
      p("Drug interaction chart", "Intermediate", ["pharmacology", "documentation"], "Build a quick-reference chart of common drug interactions and safe alternatives. Practises pharmacology; needs a pharmacology text. Outcome: a usable ward reference."),
      p("Emergency drill participation", "Intermediate", ["emergency", "procedures"], "Participate in BLS/ACLS drills and document your performance gaps. Practises acute skills; needs a training centre. Outcome: a remediation plan."),
      p("Community health camp", "Expert", ["patient-communication", "clinical-knowledge", "documentation"], "Run or assist a community health camp: screening, counselling and referral documentation. Practises public-facing medicine; needs organisational support. Outcome: screened patients with follow-up plans."),
      p("Research or audit project", "Expert", ["clinical-knowledge", "documentation", "patient-communication"], "Conduct a small clinical audit or case series with ethics awareness and a write-up. Practises evidence-based practice; needs approvals. Outcome: a presentable audit report."),
    ],
  ),

  nurse: prof(
    [
      s("patient-care", "Direct patient care", 3, ["patient care", "nursing care", "vitals", "medication administration"], [], "Nurses deliver most hands-on care; competence here is the job."),
      s("clinical-assessment", "Assessment and monitoring", 3, ["assessment", "vitals monitoring", "triage", "observations"], [], "Early recognition of deterioration saves lives."),
      s("medication", "Medication administration", 3, ["medication", "drugs", "dosage", "iv", "injections", "pharmacology"], [], "The 'five rights' and double-checking prevent harm."),
      s("empathy-communication", "Empathy and communication", 2, ["empathy", "communication", "counselling", "family support"], [], "Patients experience care through nurses' manner as much as treatment."),
      s("infection-control", "Infection prevention", 2, ["infection control", "sterile technique", "wound care", "hygiene"], [], "Preventing infections is a core nursing responsibility."),
      s("documentation-nursing", "Nursing documentation", 1, ["documentation", "nursing notes", "care plans", "charts"], [], "Accurate records ensure continuity and protect the patient."),
      s("emergency-response", "Emergency recognition and escalation", 2, ["emergency", "deterioration", "escalation", "rapid response"], [], "Recognising deterioration early and escalating correctly is a core nursing competency."),
    ],
    [
      q("nur-vitals", "clinical-assessment", "A post-op patient's BP drops from 120/80 to 90/55 with rising pulse. What do you do?", ["Wait for the doctor", "Escalate immediately: reassess, check bleeding/IV, notify the team", "Give food", "Ignore; normal fluctuation"], 1, "Falling BP with rising pulse suggests shock — early escalation saves lives."),
      q("nur-meds", "medication", "A doctor's order is ambiguous about a dose. What is the right action?", ["Guess the dose", "Withhold and clarify with the prescriber before administering", "Give half", "Ask the patient"], 1, "Never administer on ambiguity; clarification is the safe path."),
      q("nur-priority", "patient-care", "Two patients need help simultaneously: one post-surgery in pain, one pre-discharge needing transport arranged. Who first?", ["The discharge", "The post-surgical patient — pain and clinical risk come first", "Whoever shouted louder", "Split time evenly"], 1, "Clinical acuity outranks logistics every time."),
    ],
    [
      p("Vitals observation sheet", "Beginner", ["clinical-assessment", "documentation-nursing"], "Create and practise a standardised observation chart including NEWS-style scoring. Practises monitoring; needs a template. Outcome: accurate, timely recordings."),
      p("Wound care practice", "Beginner", ["infection-control", "patient-care"], "Practise aseptic wound dressing on a simulation model; document steps. Practises sterile technique; needs a training kit. Outcome: confident, compliant technique."),
      p("Medication safety checklist", "Intermediate", ["medication", "documentation-nursing"], "Design a bedside medication administration checklist covering the five rights and high-alert drugs. Practises safety; needs hospital protocols. Outcome: a checklist that reduces errors."),
      p("Patient education session", "Intermediate", ["empathy-communication", "patient-care"], "Prepare and deliver discharge education for a condition (e.g., diabetes or post-op care). Practises teaching; needs a scenario. Outcome: a patient who can self-manage."),
      p("Deterioration recognition drill", "Expert", ["clinical-assessment", "emergency-response"], "Participate in simulated deterioration scenarios and lead the early-response steps. Practises escalation; needs simulation access. Outcome: faster, correct escalation."),
      p("Care plan improvement", "Expert", ["documentation-nursing", "patient-care", "clinical-assessment"], "Audit your unit's care plans, identify gaps and implement an improvement for one patient group. Practises quality nursing; needs unit access. Outcome: measurably better care plans."),
    ],
  ),

  pharmacist: prof(
    [
      s("pharmacology", "Pharmacology and drug knowledge", 3, ["pharmacology", "drugs", "mechanism", "indications", "side effects"], [], "Drug knowledge prevents interactions, errors and harm."),
      s("dispensing", "Dispensing and compounding", 3, ["dispensing", "compounding", "formulations", "dosage forms"], [], "Accurate dispensing is the pharmacist's core responsibility."),
      s("counselling", "Patient counselling", 2, ["counselling", "patient education", "adherence", "communication"], [], "Patients who understand medicines use them correctly."),
      s("regulations", "Pharmacy regulations", 2, ["regulations", "drug laws", "controlled substances", "records", "compliance"], [], "Controlled substances and record-keeping are legally mandated."),
      s("inventory", "Inventory and procurement", 1, ["inventory", "procurement", "stock", "expiry"], [], "Pharmacies run on accurate stock and cold-chain discipline."),
      s("clinical-pharmacy", "Clinical pharmacy", 1, ["clinical pharmacy", "ward rounds", "dosing", "renal adjustment"], [], "Advanced roles adjust therapy using patient data."),
    ],
    [
      q("ph-interaction", "pharmacology", "A patient on warfarin asks for a common painkiller. What do you check?", ["Price only", "Interactions (e.g., NSAIDs raise bleeding risk) and suggest a safer alternative", "Colour", "Nothing; it's over the counter"], 1, "OTC does not mean interaction-free; checking is the pharmacist's job."),
      q("ph-label", "dispensing", "A prescription label is illegible. What do you do?", ["Guess the drug", "Contact the prescriber for clarification before dispensing", "Give a similar drug", "Refuse all patients"], 1, "Illegible prescriptions must be clarified, never guessed."),
      q("ph-counsel", "counselling", "A patient stops taking antibiotics when they feel better. What do you explain?", ["Nothing; their choice", "Incomplete courses breed resistance; finish the full course as prescribed", "Take double next time", "Switch to vitamins"], 1, "Adherence counselling prevents resistance and treatment failure."),
    ],
    [
      p("Drug information leaflet", "Beginner", ["pharmacology", "counselling"], "Write a plain-language leaflet for a common drug: uses, side effects, interactions, adherence. Practises drug knowledge and communication; needs a drug reference. Outcome: a leaflet patients understand."),
      p("Dispensing accuracy drill", "Beginner", ["dispensing", "regulations"], "Practise the dispensing workflow on mock prescriptions including label checks and records. Practises accuracy and compliance; needs mock Rx pads. Outcome: error-free routine."),
      p("Interaction database build", "Intermediate", ["pharmacology", "clinical-pharmacy"], "Compile a quick-reference interaction chart for your top 30 prescribed drugs. Practises pharmacovigilance; needs references. Outcome: a ward/clinic reference."),
      p("Medication reconciliation exercise", "Intermediate", ["clinical-pharmacy", "counselling"], "Reconcile a patient's medications across hospital and community lists; document discrepancies. Practises MTM; needs a case. Outcome: an accurate reconciled list."),
      p("Antimicrobial stewardship session", "Expert", ["pharmacology", "clinical-pharmacy", "counselling"], "Present an antimicrobial stewardship case review to prescribers with recommendations. Practises advanced practice; needs ward data. Outcome: adopted prescribing improvements."),
      p("Pharmacy operations audit", "Expert", ["inventory", "regulations", "dispensing"], "Audit stock records, expiry management and controlled-substance logs; propose fixes. Practises pharmacy management; needs access. Outcome: a compliance-ready audit."),
    ],
  ),

  physiotherapist: prof(
    [
      s("anatomy", "Anatomy and physiology", 3, ["anatomy", "physiology", "musculoskeletal", "biomechanics"], [], "Treatment is applied anatomy; guessing is unsafe."),
      s("assessment", "Patient assessment", 3, ["assessment", "examination", "range of motion", "special tests", "diagnosis"], [], "Correct assessment drives correct treatment."),
      s("modalities", "Treatment modalities", 2, ["modalities", "exercise therapy", "manual therapy", "electrotherapy", "taping"], [], "Modalities are tools; selection depends on assessment."),
      s("rehab-plans", "Rehabilitation planning", 2, ["rehabilitation", "exercise prescription", "progression", "goals"], [], "Rehab succeeds through progressive, goal-based programmes."),
      s("empathy", "Empathy and motivation", 2, ["empathy", "motivation", "communication", "adherence"], [], "Adherence is the difference between prescribed and achieved."),
      s("documentation-physio", "Documentation and outcomes", 1, ["documentation", "outcome measures", "reports", "goal setting"], [], "Measurable outcomes justify and guide treatment."),
    ],
    [
      q("ph-assessment", "assessment", "A patient has knee pain worse on stairs. Which test best isolates the cause?", ["Ask them to run", "Palpation, range-of-motion and ligament special tests", "X-ray immediately", "Prescribe rest blindly"], 1, "Systematic special tests localise the structure before imaging or treatment."),
      q("ph-progress", "rehab-plans", "A patient is pain-free but still weak and fearful of loading. What next?", ["Discharge them", "Progress loading gradually with education and graded exposure", "Stop all exercise", "Refer for surgery"], 1, "Pain-free is not recovered; graded loading restores confidence and capacity."),
      q("ph-safety", "anatomy", "A post-surgical patient wants aggressive stretching early. What is your response?", ["Stretch aggressively", "Follow surgical precautions and progress within tissue-healing timelines", "Ignore precautions", "Let them decide alone"], 1, "Healing tissue has timelines; violating precautions causes harm."),
    ],
    [
      p("Movement screen", "Beginner", ["assessment", "anatomy"], "Perform and document a standardised movement screen on a partner: squats, hinges, overhead. Practises observational assessment; needs a partner. Outcome: a documented screen with findings."),
      p("Exercise programme card", "Beginner", ["modalities", "rehab-plans"], "Write a 4-week home exercise programme for a common condition (e.g., rotator cuff) with pictures and progression. Practises prescription; needs a reference. Outcome: a programme a patient could follow."),
      p("Case note set", "Intermediate", ["assessment", "documentation-physio", "rehab-plans"], "Write full assessment notes, goals and a treatment plan for five simulated cases. Practises clinical documentation; needs case scenarios. Outcome: audit-ready notes."),
      p("Outcome measurement project", "Intermediate", ["documentation-physio", "assessment", "rehab-plans"], "Implement an outcome measure (e.g., DASH or LEFS) in your practice and analyse results across patients. Practises evidence-based practice; needs patients/consent. Outcome: outcome data you can act on."),
      p("Return-to-sport programme", "Expert", ["rehab-plans", "modalities", "empathy"], "Design a criterion-based return-to-sport programme for an athlete post-injury. Practises advanced rehab; needs a case. Outcome: a graduated plan with objective milestones."),
      p("Community outreach clinic", "Expert", ["empathy", "assessment", "modalities"], "Run a community physio clinic or screening camp for posture and workplace injuries. Practises public health physio; needs venue and referrals. Outcome: screened community members with plans."),
    ],
  ),

  surgical: prof(
    [
      s("surgical-knowledge", "Surgical anatomy and technique", 3, ["surgery", "anatomy", "operative technique", "procedures"], [], "Operative safety depends on precise anatomical knowledge."),
      s("preop-planning", "Preoperative assessment and planning", 3, ["preoperative", "planning", "consent", "risk assessment", "anaesthesia"], [], "Complications are reduced by thorough preparation."),
      s("sterile-technique", "Sterile technique and OR protocols", 2, ["sterile", "or protocols", "scrubbing", "asepsis", "surgical safety"], [], "Breach of asepsis causes infections; protocol adherence is non-negotiable."),
      s("emergency-surgery", "Emergency surgical decision-making", 2, ["emergency", "trauma", "decision making", "prioritisation"], [], "Surgical emergencies demand rapid, correct judgement."),
      s("teamwork-or", "Operating theatre teamwork", 2, ["teamwork", "communication", "leadership", "coordination"], [], "The OR is a high-stakes team sport; closed-loop communication saves lives."),
      s("postop-care", "Postoperative care", 1, ["postoperative", "complications", "wound care", "recovery"], [], "Good outcomes depend on meticulous post-op management."),
    ],
    [
      q("sg-preop", "preop-planning", "A patient's Hb is low before elective surgery. What is correct?", ["Proceed anyway", "Investigate and optimise anaemia before elective surgery unless urgent", "Transfuse blindly", "Cancel all future surgery"], 1, "Elective cases should be optimised; anaemia raises transfusion and complication risk."),
      q("sg-team", "teamwork-or", "During surgery the scrub nurse flags a missing instrument count discrepancy. What should happen?", ["Ignore it", "Pause and resolve the count before closing — never proceed on uncertainty", "Blame the nurse", "Finish quickly"], 1, "Retained items are preventable disasters; the count must be reconciled."),
      q("sg-emergency", "emergency-surgery", "A trauma patient is unstable with ongoing bleeding. What guides your decision?", ["Operative perfection", "Damage-control principles: stop bleeding, stabilise, definitive repair later", "Wait for daylight", "Family preference only"], 1, "Damage-control surgery prioritises survival over definitive repair in instability."),
    ],
    [
      p("Operative anatomy study", "Beginner", ["surgical-knowledge", "preop-planning"], "Prepare an operative anatomy briefing for a common procedure with landmarks and hazards. Practises surgical knowledge; needs atlases. Outcome: a briefing you could teach from."),
      p("Surgical safety checklist", "Beginner", ["sterile-technique", "teamwork-or"], "Complete the WHO surgical safety checklist simulation for three scenarios. Practises safety culture; needs a simulation or checklist. Outcome: fluent checklist use."),
      p("Case presentation", "Intermediate", ["preop-planning", "postop-care", "surgical-knowledge"], "Present five surgical cases with indication, plan and anticipated complications. Practises surgical reasoning; needs case sources. Outcome: consultant-standard presentations."),
      p("Skills lab practice", "Intermediate", ["sterile-technique", "surgical-knowledge"], "Attend or simulate a surgical skills lab: suturing, knot-tying and basic procedures. Practises manual skills; needs a lab. Outcome: demonstrated competence."),
      p("Postoperative complication review", "Expert", ["postop-care", "surgical-knowledge", "emergency-surgery"], "Review a series of post-op complications and write prevention recommendations. Practises quality improvement; needs case data. Outcome: an actionable safety report."),
      p("Morbidity & mortality presentation", "Expert", ["surgical-knowledge", "teamwork-or", "emergency-surgery"], "Prepare and deliver an M&M-style case analysis with systems-based recommendations. Practises surgical accountability; needs a real case. Outcome: a learning presentation."),
    ],
  ),

  diagnostics: prof(
    [
      s("diagnostic-reasoning", "Diagnostic reasoning", 3, ["diagnosis", "differential", "clinical reasoning", "investigations"], [], "Correct diagnosis is the highest-value skill in medicine."),
      s("imaging-pathology", "Imaging and pathology interpretation", 3, ["radiology", "pathology", "imaging", "histology", "slides", "scans"], [], "Speciality practice centres on reading diagnostic evidence."),
      s("specialty-knowledge", "Speciality medical knowledge", 3, ["speciality", "disease", "guidelines", "evidence"], [], "Depth in your field distinguishes the specialist."),
      s("patient-communication-dx", "Patient communication", 2, ["communication", "counselling", "breaking bad news", "consent"], [], "Delivering diagnoses requires skill, empathy and honesty."),
      s("procedures-dx", "Specialist procedures", 2, ["procedures", "biopsy", "endoscopy", "aspiration", "technique"], [], "Hands-on diagnostic procedures carry their own risks."),
      s("multidisciplinary", "Multidisciplinary teamwork", 1, ["teamwork", "mdt", "referrals", "collaboration"], [], "Modern care is team-based; specialists must communicate clearly."),
    ],
    [
      q("dx-differential", "diagnostic-reasoning", "A patient has weight loss, night sweats and lymphadenopathy. What is your approach?", ["Diagnose immediately", "Build a differential, order targeted investigations and avoid premature closure", "Prescribe vitamins", "Discharge"], 1, "Classic red flags demand systematic differential diagnosis, not jumping to one answer."),
      q("dx-communication", "patient-communication-dx", "Investigations confirm a serious diagnosis. How do you tell the patient?", ["Send a letter", "Private setting, clear honest information, time for questions and a plan", "Tell the family only", "Minimise it to avoid worry"], 1, "Breaking serious news is a skill: private, honest, paced and supported."),
      q("dx-correlation", "imaging-pathology", "A scan shows a lesion but the biopsy is benign. What next?", ["Ignore the discrepancy", "Correlate clinically and radiologically; consider sampling error or another diagnosis", "Repeat surgery immediately", "Discharge"], 1, "Diagnostic disciplines must be reconciled; discordance demands further evaluation."),
    ],
    [
      p("Case-based learning set", "Beginner", ["diagnostic-reasoning", "specialty-knowledge"], "Work through twenty specialty cases building differentials before checking answers. Practises reasoning; needs case books. Outcome: faster, wider differentials."),
      p("Image interpretation practice", "Beginner", ["imaging-pathology", "specialty-knowledge"], "Interpret 50 teaching scans/slides with a radiologist or pathologist. Practises pattern recognition; needs teaching files. Outcome: reliable pattern library."),
      p("Referral letter set", "Intermediate", ["patient-communication-dx", "multidisciplinary", "diagnostic-reasoning"], "Write concise, complete referral letters for ten cases with history, findings and question. Practises clinical communication; needs cases. Outcome: letters specialists praise."),
      p("Guideline review", "Intermediate", ["specialty-knowledge", "diagnostic-reasoning"], "Review a specialty guideline and map it to your local practice gaps. Practises evidence-based care; needs guideline access. Outcome: an adoption plan."),
      p("Multidisciplinary case presentation", "Expert", ["multidisciplinary", "diagnostic-reasoning", "imaging-pathology"], "Present complex cases at an MDT and integrate input into management plans. Practises team diagnosis; needs MDT access. Outcome: integrated care plans."),
      p("Audit or research project", "Expert", ["specialty-knowledge", "diagnostic-reasoning", "imaging-pathology"], "Conduct a diagnostic accuracy or outcome audit in your specialty with statistical support. Practises specialist research; needs approvals. Outcome: a publishable audit."),
    ],
  ),

  "allied-health": prof(
    [
      s("patient-centred-care", "Patient-centred care", 3, ["patient care", "empathy", "communication", "counselling", "holistic"], [], "Allied health succeeds through trust and whole-person care."),
      s("clinical-skills", "Specialist clinical skills", 3, ["clinical skills", "assessment", "technique", "procedure"], [], "Each allied role has hands-on skills that define competence."),
      s("rehabilitation", "Rehabilitation and recovery", 2, ["rehabilitation", "recovery", "mobility", "independence"], [], "Restoring function is the shared allied-health mission."),
      s("documentation-allied", "Documentation and reporting", 2, ["documentation", "reports", "records", "outcome measures"], [], "Clear records ensure continuity and demonstrate value."),
      s("teamwork-health", "Interprofessional teamwork", 2, ["teamwork", "referrals", "multidisciplinary", "communication"], [], "Allied professionals work inside care teams."),
      s("safety-health", "Safety and infection control", 1, ["safety", "infection control", "risk", "manual handling"], [], "Hands-on care carries physical and infection risks."),
    ],
    [
      q("ah-adherence", "patient-centred-care", "A patient is non-adherent with home exercises. What is the best response?", ["Discharge them", "Explore barriers, adjust the programme and rebuild motivation together", "Blame the patient", "Stop treatment"], 1, "Adherence problems usually have solvable causes; curiosity beats blame."),
      q("ah-priority", "clinical-skills", "During treatment you notice a sign suggesting a serious unrelated condition. What do you do?", ["Ignore it", "Document and escalate promptly while continuing safe care", "Panic the patient", "Wait until next visit"], 1, "Scope-of-practice includes recognising and referring red flags."),
      q("ah-document", "documentation-allied", "A colleague's notes are vague and incomplete. What should you do?", ["Copy them", "Document your own accurate observations and flag the gap through proper channels", "Alter their notes", "Say nothing"], 1, "Your documentation protects the patient and yourself; gaps get flagged, not hidden."),
    ],
    [
      p("Initial assessment practice", "Beginner", ["clinical-skills", "patient-centred-care"], "Perform and document a full initial assessment for your discipline on a simulated patient. Practises assessment; needs a scenario. Outcome: a complete, structured assessment."),
      p("Patient education resource", "Beginner", ["patient-centred-care", "documentation-allied"], "Create a plain-language handout for a common condition in your field. Practises health literacy; needs a topic. Outcome: a resource patients actually use."),
      p("Rehabilitation programme", "Intermediate", ["rehabilitation", "clinical-skills", "documentation-allied"], "Design a four-week rehab programme with measurable goals for a sample case. Practises planning; needs a case. Outcome: a progressive, goal-based plan."),
      p("Interprofessional referral", "Intermediate", ["teamwork-health", "documentation-allied", "patient-centred-care"], "Write a structured referral to another discipline and follow up on the response. Practises teamwork; needs a partner service. Outcome: a closed-loop referral."),
      p("Community health drive", "Expert", ["patient-centred-care", "safety-health", "teamwork-health"], "Organise a community screening or health-education drive for your specialty. Practises public health; needs venue and partners. Outcome: a documented community event."),
      p("Quality improvement project", "Expert", ["documentation-allied", "clinical-skills", "rehabilitation"], "Audit your service's outcomes, identify one gap and implement a measured improvement. Practises QI; needs service data. Outcome: improved outcomes with evidence."),
    ],
  ),

  "life-sciences": prof(
    [
      s("lab-technique", "Laboratory technique", 3, ["lab skills", "pipetting", "aseptic technique", "equipment", "protocols"], [], "Research quality is set by bench technique."),
      s("experimental-design", "Experimental design", 3, ["experiments", "controls", "variables", "replication", "statistics"], ["khan-stats"], "Good science isolates variables and repeats itself."),
      s("data-analysis-bio", "Data analysis", 2, ["data analysis", "statistics", "python", "r", "bioinformatics"], ["pandas", "khan-stats"], "Modern bioscience runs on computational analysis."),
      s("literature-bio", "Literature and scientific writing", 2, ["literature", "writing", "papers", "review"], [], "Findings must be positioned and communicated rigorously."),
      s("safety-lab", "Lab safety and compliance", 2, ["safety", "biosafety", "ethics", "animal welfare", "regulations"], [], "Biological work carries safety and ethical obligations."),
      s("collaboration-research", "Collaboration and presentation", 1, ["collaboration", "presentations", "teamwork", "seminars"], [], "Science advances through shared work and critique."),
    ],
    [
      q("ls-control", "experimental-design", "Your treatment group shows an effect but there is no control group. What is the problem?", ["None", "You cannot attribute the effect to the treatment — confounders unmeasured", "Too much data", "The lab is too clean"], 1, "Without controls, observed effects may come from anything else."),
      q("ls-repro", "lab-technique", "A result cannot be reproduced by another lab. What is the most likely cause?", ["They are bad scientists", "Undocumented variables: reagent batch, protocol detail, equipment calibration", "Luck", "Different weather"], 1, "Reproducibility failures usually trace to undocumented experimental detail."),
      q("ls-safety", "safety-lab", "You spill a biological sample outside the hood. What do you do?", ["Wipe and continue", "Follow spill protocol: alert, contain, decontaminate, document", "Ignore it", "Blame the sample"], 1, "Spill response is trained protocol, not improvisation."),
    ],
    [
      p("Protocol optimisation", "Beginner", ["lab-technique", "experimental-design"], "Optimise a basic protocol (PCR, staining or assay) and document improvements. Practises bench craft; needs lab access. Outcome: a robust, documented protocol."),
      p("Data analysis project", "Beginner", ["data-analysis-bio", "experimental-design"], "Analyse a public biological dataset and present three findings. Practises bioinformatics; needs Python/R basics. Outcome: a reproducible notebook."),
      p("Journal club presentation", "Intermediate", ["literature-bio", "collaboration-research"], "Present and critically appraise a research paper for your group. Practises scientific communication; needs a paper. Outcome: a structured critique."),
      p("Small research project", "Intermediate", ["experimental-design", "lab-technique", "data-analysis-bio"], "Design and run a small experiment with proper controls and analyse results. Practises the scientific method; needs lab access. Outcome: a poster or report."),
      p("Grant-style proposal", "Expert", ["experimental-design", "literature-bio", "data-analysis-bio"], "Write a research proposal with hypothesis, methods, budget and timeline. Practises research leadership; needs a real topic. Outcome: a fundable proposal."),
      p("Thesis or major project", "Expert", ["experimental-design", "lab-technique", "literature-bio", "data-analysis-bio"], "Execute an independent research project end to end: design, data, analysis, write-up. Practises research autonomy; needs supervisor support. Outcome: a thesis-grade piece of work."),
    ],
  ),
};
