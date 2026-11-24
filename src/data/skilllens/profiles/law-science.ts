import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "legal-practice": prof(
    [
      s("legal-knowledge", "Legal knowledge and research", 3, ["law", "statutes", "case law", "research", "precedent"], [], "Legal advice is only as good as the research behind it."),
      s("drafting", "Legal drafting", 3, ["drafting", "contracts", "agreements", "documents", "pleadings"], [], "Precision in words prevents disputes and defeats."),
      s("ethics-law", "Legal ethics", 3, ["ethics", "confidentiality", "advocate client privilege", "professional conduct"], [], "Ethical breaches end careers; duty to court and client is paramount."),
      s("courtroom", "Courtroom and advocacy", 2, ["court", "litigation", "arguments", "evidence", "procedure"], [], "Oral advocacy and procedure knowledge win cases."),
      s("client-management", "Client counselling", 2, ["client", "counselling", "negotiation", "communication"], [], "Lawyers translate law into advice clients can act on."),
      s("technology-law", "Legal technology", 1, ["research tools", "e-filing", "document management", "case management"], [], "Modern practice runs on legal tech and databases."),
    ],
    [
      q("lp-privilege", "ethics-law", "A client asks you to hide evidence of a crime. What do you do?", ["Comply", "Decline, explain your duties, and withdraw if the client insists on wrongdoing", "Hide it anyway", "Report them publicly"], 1, "You cannot assist crime; duties to court and honesty override client instructions."),
      q("lp-drafting", "drafting", "A contract clause is ambiguous about payment timing. What is the risk?", ["None", "Ambiguity invites disputes; draft precisely or define the term", "It looks professional", "Courts always favour sellers"], 1, "Ambiguity is a defect; precision is the lawyer's product."),
      q("lp-research", "legal-knowledge", "Opposing counsel cites a case you have never seen. What do you do before responding?", ["Ignore it", "Read and verify the case, check it is still good law, then respond", "Deny it exists", "Admit defeat"], 1, "Never answer authority you have not verified — it may be overruled."),
    ],
    [
      p("Contract review memo", "Beginner", ["drafting", "legal-knowledge"], "Review a real or sample contract and write a risk memo. Practises document analysis; needs a contract. Outcome: a memo a partner could sign off."),
      p("Legal research memo", "Beginner", ["legal-knowledge", "client-management"], "Research a legal question and write a plain-language memo for a client. Practises research and translation; needs a question. Outcome: actionable advice."),
      p("Draft agreement", "Intermediate", ["drafting", "ethics-law"], "Draft a simple agreement (NDA, service or lease) with proper clauses. Practises drafting; needs a template and facts. Outcome: an enforceable document."),
      p("Mock court exercise", "Intermediate", ["courtroom", "legal-knowledge"], "Prepare and argue a moot or mock case with skeleton arguments. Practises advocacy; needs a problem paper. Outcome: confident courtroom delivery."),
      p("Case strategy opinion", "Expert", ["legal-knowledge", "courtroom", "client-management"], "Write a strategy opinion on a real or simulated dispute: strengths, risks, options and recommendation. Practises legal judgment; needs a brief. Outcome: advice a client could decide on."),
      p("Pro bono matter", "Expert", ["client-management", "drafting", "legal-knowledge"], "Take on a pro bono or clinic matter end to end: intake, advice, documents, follow-through. Practises real practice; needs a clinic. Outcome: a resolved matter."),
    ],
  ),

  "paralegal-compliance": prof(
    [
      s("legal-support", "Legal support work", 3, ["paralegal", "legal research", "document preparation", "case management"], [], "Paralegals multiply lawyer capacity through research and preparation."),
      s("compliance", "Regulatory compliance", 3, ["compliance", "regulations", "policies", "risk", "monitoring"], [], "Compliance officers keep organisations inside the law."),
      s("attention-detail", "Attention to detail", 3, ["accuracy", "detail", "documentation", "deadlines"], [], "Legal errors are expensive; precision is the job."),
      s("investigation", "Investigation and review", 2, ["investigation", "review", "screening", "due diligence"], [], "Compliance work means finding problems before regulators do."),
      s("communication-comp", "Communication and reporting", 2, ["communication", "reports", "training", "stakeholders"], [], "Compliance succeeds through clear escalation and training."),
      s("technology-comp", "Compliance technology", 1, ["grc tools", "screening software", "databases", "automation"], [], "Modern compliance runs on GRC platforms and screening tools."),
    ],
    [
      q("pc-compliance", "compliance", "A policy violation is discovered in a routine review. What is correct?", ["Ignore it", "Document, escalate per policy and ensure remediation — hiding breaches compounds liability", "Delete the records", "Blame the employee publicly"], 1, "Compliance failures must be documented and remediated; concealment is worse."),
      q("pc-screening", "investigation", "A vendor fails sanctions screening but is strategically important. What do you do?", ["Approve anyway", "Escalate to compliance/legal leadership; never override screening unilaterally", "Falsify the screen", "Resign"], 1, "Screening hits require formal escalation, not quiet overrides."),
      q("pc-document", "attention-detail", "A filing deadline is tomorrow and documents are incomplete. What is right?", ["File anyway", "Request extension if possible or flag the risk immediately — never hide incompleteness", "Backdate documents", "Skip the filing"], 1, "Deadlines and completeness are non-negotiable; flag problems early."),
    ],
    [
      p("Contract review checklist", "Beginner", ["legal-support", "attention-detail"], "Create and apply a contract review checklist on sample agreements. Practises review craft; needs contracts. Outcome: consistent, thorough reviews."),
      p("Regulatory briefing", "Beginner", ["compliance", "communication-comp"], "Write a plain-language briefing on a new regulation for non-specialists. Practises translation; needs the regulation. Outcome: staff who understand their obligations."),
      p("Case chronology", "Intermediate", ["legal-support", "attention-detail"], "Build a detailed chronology from case documents for a legal team. Practises case preparation; needs documents. Outcome: a chronology counsel can rely on."),
      p("Compliance audit", "Intermediate", ["compliance", "investigation", "attention-detail"], "Audit a small function against policies and report findings. Practises audit work; needs access. Outcome: a findings report with remediation."),
      p("Policy drafting", "Expert", ["compliance", "communication-comp", "attention-detail"], "Draft or revise an organisational policy with stakeholder consultation. Practises policy work; needs organisational context. Outcome: an adopted policy."),
      p("Training programme", "Expert", ["communication-comp", "compliance", "investigation"], "Design and deliver a compliance training programme with assessment. Practises enablement; needs a topic and audience. Outcome: trained, tested staff."),
    ],
  ),

  "public-administration": prof(
    [
      s("policy-analysis", "Policy analysis", 3, ["policy", "analysis", "evidence", "options", "impact assessment"], [], "Public decisions need evidence and honest trade-offs."),
      s("public-service", "Public service delivery", 3, ["public service", "programmes", "implementation", "citizens", "schemes"], [], "The state's job is delivering services people depend on."),
      s("law-admin", "Administrative law and procedure", 2, ["administrative law", "rules", "procedure", "fairness", "due process"], [], "Government acts under legal constraints; procedure protects citizens."),
      s("data-gov", "Data and evidence for governance", 2, ["data", "evidence", "monitoring", "evaluation", "statistics"], ["khan-stats"], "Good governance is measured, not asserted."),
      s("stakeholders-gov", "Stakeholder engagement", 2, ["stakeholders", "consultation", "public hearing", "communication"], [], "Legitimate decisions involve those affected."),
      s("ethics-gov", "Public ethics and integrity", 1, ["ethics", "integrity", "rtI", "transparency", "corruption prevention"], [], "Public office demands integrity systems, not just personal virtue."),
    ],
    [
      q("pa-policy", "policy-analysis", "A scheme looks popular but evaluation shows poor outcomes for the poorest. What do you recommend?", ["Continue; popularity is enough", "Recommend redesign or targeted fixes based on the evidence", "Cancel immediately", "Ignore the data"], 1, "Policy is judged by outcomes for intended beneficiaries, not headlines."),
      q("pa-fairness", "law-admin", "A citizen's application is delayed indefinitely with no reason given. What is the procedural issue?", ["None", "Lack of reasoned decision and natural justice — a potential violation", "Speed is all that matters", "Citizens should wait"], 1, "Administrative action requires reasons and fair procedure."),
      q("pa-data", "data-gov", "A programme's targets are met on paper but field reports suggest otherwise. What do you do?", ["Report success", "Investigate the gap: verification, ground reporting and honest assessment", "Blame field staff", "Change the targets"], 1, "Discrepancies between reports and reality demand investigation."),
    ],
    [
      p("Policy note", "Beginner", ["policy-analysis", "data-gov"], "Write a one-page policy note on a local issue with options and evidence. Practises policy analysis; needs a topic. Outcome: a decision-ready note."),
      p("Scheme evaluation", "Beginner", ["data-gov", "policy-analysis"], "Evaluate a small public programme using available data and field inputs. Practises evaluation; needs programme access. Outcome: an honest assessment."),
      p("Public hearing preparation", "Intermediate", ["stakeholders-gov", "policy-analysis"], "Prepare for and document a public consultation on a proposal. Practises engagement; needs a real consultation. Outcome: documented inputs and responses."),
      p("RTI or appeal drafting", "Intermediate", ["law-admin", "stakeholders-gov"], "Draft an RTI application or appeal with correct procedure and grounds. Practises legal procedure; needs a case. Outcome: a properly framed request."),
      p("Department performance review", "Expert", ["data-gov", "policy-analysis", "public-service"], "Analyse a department's performance data and recommend improvements to leadership. Practises governance review; needs data access. Outcome: an evidence-based improvement plan."),
      p("Pilot programme design", "Expert", ["policy-analysis", "public-service", "data-gov"], "Design a pilot for a new scheme: design, indicators, monitoring and scale-up criteria. Practises programme design; needs departmental mandate. Outcome: an approved pilot."),
    ],
  ),

  /* ---- science-mathematics ---- */
  "physical-sciences": prof(
    [
      s("scientific-method", "Scientific method", 3, ["scientific method", "hypothesis", "experiments", "controls", "analysis"], [], "Physical science advances through testable claims and evidence."),
      s("physics-chem", "Physics and chemistry fundamentals", 3, ["physics", "chemistry", "mechanics", "thermodynamics", "quantum", "organic"], ["khan-academy"], "Domain depth is the price of admission."),
      s("lab-skills", "Laboratory skills", 2, ["lab skills", "instruments", "measurements", "safety", "calibration"], [], "Instruments and technique determine measurement quality."),
      s("mathematics-sci", "Mathematics for science", 2, ["maths", "calculus", "differential equations", "statistics", "modelling"], ["khan-linear-algebra", "khan-stats"], "Science quantifies; mathematical fluency is essential."),
      s("data-analysis-sci", "Data analysis", 2, ["data analysis", "python", "statistics", "visualisation"], ["pandas", "khan-stats"], "Modern experiments generate data requiring analysis."),
      s("communication-sci", "Scientific communication", 1, ["writing", "presentations", "papers", "posters"], [], "Science is communicated or it did not happen."),
    ],
    [
      q("ps-measure", "lab-skills", "Two measurements of the same quantity differ by 5%. What does this indicate?", ["Nothing", "Measurement uncertainty or technique variation — investigate sources", "The instrument is perfect", "Round the numbers"], 1, "Real measurements have uncertainty; understanding its sources is scientific."),
      q("ps-hypothesis", "scientific-method", "Your hypothesis is disproven. What is the correct scientific response?", ["Discard the data", "Report the negative result honestly — it is still knowledge", "Change the hypothesis to fit", "Blame the equipment"], 1, "Negative results are valid science; suppressing them corrupts the record."),
      q("ps-model", "mathematics-sci", "A model fits your data perfectly but makes absurd predictions outside your range. What is wrong?", ["Nothing", "Overfitting: the model captured noise, not the underlying law", "The data is wrong", "Use more data points"], 1, "Perfect fit with absurd extrapolation is the signature of overfitting."),
    ],
    [
      p("Measurement uncertainty lab", "Beginner", ["lab-skills", "scientific-method"], "Measure a physical quantity repeatedly and compute uncertainty properly. Practises measurement; needs basic equipment. Outcome: a report with error bars."),
      p("Classic experiment replication", "Beginner", ["scientific-method", "lab-skills"], "Replicate a classic physics or chemistry experiment and compare with theory. Practises method; needs lab access. Outcome: a comparison report."),
      p("Data analysis of a dataset", "Intermediate", ["data-analysis-sci", "mathematics-sci"], "Analyse a public scientific dataset: clean, model, visualise, interpret. Practises analysis; needs Python. Outcome: a reproducible notebook."),
      p("Instrument calibration project", "Intermediate", ["lab-skills", "scientific-method"], "Calibrate an instrument against standards and document the procedure. Practises metrology; needs equipment. Outcome: a calibration certificate."),
      p("Independent research project", "Expert", ["scientific-method", "physics-chem", "data-analysis-sci"], "Design and execute an original experiment or computational study. Practises research autonomy; needs supervision. Outcome: a thesis-grade result."),
      p("Scientific paper", "Expert", ["communication-sci", "scientific-method", "data-analysis-sci"], "Write a full paper: introduction, methods, results, discussion for journal submission. Practises scientific writing; needs a project. Outcome: a submittable manuscript."),
    ],
  ),

  "life-science-research": prof(
    [
      s("molecular-bio", "Molecular biology", 3, ["molecular biology", "genetics", "dna", "proteins", "cell biology"], [], "Life science research rests on molecular fundamentals."),
      s("experimental-bio", "Experimental technique", 3, ["experiments", "pipetting", "cell culture", "pcr", "microscopy", "sterile technique"], [], "Bench skill determines data quality."),
      s("bioinformatics", "Bioinformatics and data", 2, ["bioinformatics", "python", "r", "genomics", "statistics"], ["pandas", "khan-stats"], "Modern biology is computational; analysis skills are essential."),
      s("ecology-field", "Ecology and fieldwork", 2, ["ecology", "fieldwork", "biodiversity", "sampling", "statistics"], [], "Organismal and ecological research needs field methods."),
      s("scientific-writing-bio", "Scientific writing", 2, ["writing", "papers", "review", "posters"], [], "Research is communicated through papers and talks."),
      s("lab-safety-bio", "Lab safety and ethics", 1, ["safety", "biosafety", "ethics", "animal welfare", "ibc"], [], "Biological research carries safety and ethical obligations."),
    ],
    [
      q("lb-control", "experimental-bio", "Your PCR shows bands in the negative control. What does this mean?", ["Ignore it", "Contamination: results are invalid until contamination is eliminated", "The experiment worked", "Use brighter bands"], 1, "Control failures invalidate the run; contamination must be found and fixed."),
      q("lb-repro", "experimental-bio", "A published result cannot be reproduced in your lab. What is the most likely cause?", ["They fabricated it", "Undocumented variables: reagent batch, protocol detail, equipment differences", "Your lab is worse", "Luck"], 1, "Reproducibility failures usually trace to undocumented experimental detail."),
      q("lb-analysis", "bioinformatics", "A genomic analysis finds thousands of 'significant' genes. What statistical concern applies?", ["None", "Multiple testing: without correction, false positives are guaranteed", "Too few genes", "Wrong organism"], 1, "Thousands of tests require multiple-comparison correction."),
    ],
    [
      p("PCR optimisation", "Beginner", ["experimental-bio", "molecular-bio"], "Optimise a PCR protocol: annealing temperature, controls, yield. Practises bench technique; needs reagents and thermocycler. Outcome: a robust protocol."),
      p("Sequence analysis", "Beginner", ["bioinformatics", "molecular-bio"], "Analyse public sequence data: alignment, variant calling, interpretation. Practises bioinformatics; needs Python/R. Outcome: a documented analysis."),
      p("Field survey", "Intermediate", ["ecology-field", "experimental-bio"], "Design and run a biodiversity or ecology field survey with proper sampling. Practises field methods; needs permits and equipment. Outcome: a dataset and report."),
      p("Cell culture project", "Intermediate", ["experimental-bio", "molecular-bio"], "Maintain cell lines, run an assay and analyse results with proper controls. Practises cell biology; needs lab access. Outcome: reproducible data."),
      p("Independent research project", "Expert", ["experimental-bio", "molecular-bio", "bioinformatics"], "Execute an original research project end to end: question, experiments, analysis, write-up. Practises research autonomy; needs supervision. Outcome: a thesis-grade study."),
      p("Scientific paper", "Expert", ["scientific-writing-bio", "experimental-bio", "bioinformatics"], "Write a full research paper for journal submission from your own data. Practises scientific writing; needs a project. Outcome: a submittable manuscript."),
    ],
  ),

  "mathematics-statistics": prof(
    [
      s("mathematical-foundations", "Mathematical foundations", 3, ["mathematics", "calculus", "linear algebra", "probability", "proofs"], ["khan-linear-algebra", "khan-stats"], "Mathematics is built on rigorous foundations."),
      s("statistics-applied", "Applied statistics", 3, ["statistics", "regression", "hypothesis testing", "bayesian", "experimental design"], ["khan-stats"], "Statistical inference turns data into evidence."),
      s("programming-math", "Programming for mathematics", 2, ["python", "r", "matlab", "mathematica", "sage"], ["python-tutorial", "pandas"], "Computational tools extend what mathematicians can explore."),
      s("modelling", "Mathematical modelling", 2, ["modelling", "differential equations", "optimization", "simulation"], [], "Models translate real problems into mathematical form."),
      s("rigor", "Rigour and proof", 2, ["proofs", "logic", "rigor", "formal methods"], [], "Mathematical truth demands proof, not plausibility."),
      s("communication-math", "Mathematical communication", 1, ["writing", "presentations", "visualisation", "exposition"], [], "Mathematics is communicated through clear exposition."),
    ],
    [
      q("ms-proof", "rigor", "A conjecture holds for all tested cases. Is it proven?", ["Yes", "No — universal claims require proof, not examples", "Maybe", "Ask a friend"], 1, "Examples suggest; proofs establish. Mathematics demands the latter."),
      q("ms-stats", "statistics-applied", "A p-value of 0.03 is reported as 'proof the treatment works'. What is the correct interpretation?", ["Proof", "Evidence against the null under assumptions; not proof of the alternative", "The treatment is 97% effective", "The data is wrong"], 1, "P-values measure evidence against null, not proof of causation."),
      q("ms-model", "modelling", "A model fits historical data perfectly but fails on new data. What is the likely cause?", ["Bad luck", "Overfitting: the model captured noise rather than the underlying process", "The world changed", "Use more variables"], 1, "Perfect fit with poor prediction is the signature of overfitting."),
    ],
    [
      p("Proof writing practice", "Beginner", ["rigor", "mathematical-foundations"], "Write complete proofs for twenty elementary theorems. Practises proof craft; needs a text. Outcome: rigorous, readable proofs."),
      p("Statistical analysis project", "Beginner", ["statistics-applied", "programming-math"], "Analyse a real dataset with proper inference: assumptions, tests, interpretation. Practises applied statistics; needs Python/R. Outcome: a defensible analysis."),
      p("Mathematical modelling exercise", "Intermediate", ["modelling", "mathematical-foundations"], "Model a real phenomenon (epidemic spread, queue, market) mathematically and simulate it. Practises modelling; needs computational tools. Outcome: a validated model."),
      p("Research paper reading", "Intermediate", ["communication-math", "rigor"], "Read and present a research paper, reconstructing its proofs and identifying gaps. Practises scholarship; needs a paper. Outcome: a critical exposition."),
      p("Original research contribution", "Expert", ["rigor", "mathematical-foundations", "modelling"], "Develop and prove a new result or solve an open problem. Practises research; needs a mentor. Outcome: a publishable contribution."),
      p("Math outreach programme", "Expert", ["communication-math", "modelling"], "Design and deliver a mathematics outreach programme making research accessible. Practises communication; needs an audience. Outcome: an engaging programme."),
    ],
  ),

  "environmental-science": prof(
    [
      s("ecology", "Ecology and ecosystems", 3, ["ecology", "ecosystems", "biodiversity", "populations", "habitats"], [], "Environmental science starts with understanding living systems."),
      s("environmental-chem", "Environmental chemistry", 3, ["environmental chemistry", "pollution", "contaminants", "analysis", "toxicology"], [], "Pollutants and their fate drive environmental risk."),
      s("gis", "GIS and spatial analysis", 2, ["gis", "spatial analysis", "remote sensing", "qgis", "arcgis"], [], "Environmental patterns are spatial; GIS reveals them."),
      s("climate-science", "Climate science", 2, ["climate", "atmosphere", "models", "impacts", "mitigation"], [], "Climate change is the defining environmental challenge."),
      s("policy-env", "Environmental policy", 2, ["policy", "regulations", "conservation", "sustainability", "esg"], [], "Science informs policy; policy enables action."),
      s("fieldwork-env", "Field methods", 1, ["fieldwork", "sampling", "surveys", "monitoring", "data collection"], [], "Environmental data comes from careful fieldwork."),
    ],
    [
      q("env-impact", "ecology", "A proposed development will drain a wetland. What is the key environmental concern?", ["Construction noise", "Loss of habitat, biodiversity and ecosystem services like flood control", "Paint colour", "Traffic"], 1, "Wetlands provide irreplaceable ecosystem services; their loss has cascading effects."),
      q("env-data", "gis", "Two studies report different deforestation rates for the same region. What explains the discrepancy?", ["One is lying", "Different definitions, time periods, sensors or classification methods", "The forest grew", "Satellite error"], 1, "Deforestation metrics depend on definitions and methods; comparability matters."),
      q("env-policy", "policy-env", "A conservation policy protects land but displaces local communities. What is the balanced response?", ["Ignore communities", "Design policies that protect both ecosystems and livelihoods — justice is part of sustainability", "Remove protection", "Blame the communities"], 1, "Durable conservation requires social legitimacy; exclusion breeds conflict."),
    ],
    [
      p("Biodiversity survey", "Beginner", ["ecology", "fieldwork-env"], "Conduct a local biodiversity survey with proper sampling and identification. Practises field ecology; needs permits and equipment. Outcome: a species inventory."),
      p("Pollution monitoring project", "Beginner", ["environmental-chem", "fieldwork-env"], "Collect and analyse environmental samples (water, soil, air) for contaminants. Practises environmental chemistry; needs lab access. Outcome: a contamination report."),
      p("GIS analysis", "Intermediate", ["gis", "ecology"], "Map and analyse spatial patterns of land use, deforestation or species distribution. Practises GIS; needs QGIS/ArcGIS and data. Outcome: a series of maps with analysis."),
      p("Climate impact assessment", "Intermediate", ["climate-science", "policy-env"], "Assess climate impacts on a local sector or ecosystem and propose adaptations. Practises climate science; needs data. Outcome: an impact report."),
      p("EIA report", "Expert", ["ecology", "environmental-chem", "policy-env"], "Prepare an environmental impact assessment for a proposed project. Practises EIA; needs project details. Outcome: a regulatory-grade assessment."),
      p("Conservation policy brief", "Expert", ["policy-env", "ecology", "climate-science"], "Write a policy brief on a conservation challenge with evidence-based recommendations. Practises policy work; needs research. Outcome: a decision-ready brief."),
    ],
  ),
};
