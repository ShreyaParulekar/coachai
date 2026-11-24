import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "architectural-design": prof(
    [
      s("design-concepts", "Architectural design", 3, ["design", "concepts", "form", "space", "aesthetics"], [], "Architecture begins with spatial ideas resolved into buildable form."),
      s("technical-drawing", "Technical drawing and documentation", 3, ["drawings", "cad", "autocad", "revit", "plans", "details"], [], "Ideas become buildings through precise documentation."),
      s("building-science", "Building science", 2, ["building science", "structures", "materials", "physics", "services"], [], "Buildings must stand, keep dry and perform."),
      s("regulations-codes", "Building codes and regulations", 2, ["codes", "regulations", "permitting", "compliance", "zoning"], [], "Designs must satisfy codes to be built legally."),
      s("construction-knowledge", "Construction knowledge", 2, ["construction", "materials", "methods", "sequencing", "site"], [], "Designers who understand construction produce buildable work."),
      s("presentation", "Presentation and communication", 2, ["presentation", "visualisation", "models", "clients", "writing"], [], "Architecture is sold and explained, not just drawn."),
    ],
    [
      q("ar-codes", "regulations-codes", "A client's dream design violates setback requirements. What do you do?", ["Draw it anyway", "Explain the constraint and redesign within code while preserving intent", "Ignore codes", "Blame the client"], 1, "Good architects solve within constraints, not against them."),
      q("ar-drawing", "technical-drawing", "A detail drawing omits waterproofing at a critical junction. What is the risk?", ["None", "Water ingress and structural damage — details must be complete and correct", "It looks fine", "Contractors will guess"], 1, "Incomplete details become building defects; documentation must be exhaustive."),
      q("ar-site", "construction-knowledge", "The contractor says your design is 'unbuildable' as drawn. What is your response?", ["Insist blindly", "Review constructability, revise details with the contractor's input", "Blame the contractor", "Quit the project"], 1, "Design and construction are collaborative; constructability reviews prevent failure."),
    ],
    [
      p("Concept design exercise", "Beginner", ["design-concepts", "presentation"], "Develop a concept for a small building: site analysis, programme, massing, presentation boards. Practises design process; needs a brief. Outcome: a presented concept."),
      p("Technical drawing set", "Beginner", ["technical-drawing", "building-science"], "Produce a complete drawing set for a simple structure: plans, sections, details. Practises documentation; needs a design. Outcome: a buildable drawing set."),
      p("Code compliance check", "Intermediate", ["regulations-codes", "technical-drawing"], "Check a design against local building codes and document required changes. Practises code literacy; needs codes and drawings. Outcome: a compliance report."),
      p("Material study model", "Intermediate", ["building-science", "construction-knowledge", "design-concepts"], "Build a study model exploring material and structural options for a design. Practises material thinking; needs models. Outcome: an informed material palette."),
      p("Competition entry", "Expert", ["design-concepts", "technical-drawing", "presentation"], "Enter an architectural competition with a complete submission: concept, drawings, rendering. Practises competition practice; needs a brief. Outcome: a submitted entry."),
      p("Construction documentation", "Expert", ["technical-drawing", "construction-knowledge", "regulations-codes"], "Produce full construction documentation for a real or academic project: details, specs, schedules. Practises delivery documentation; needs a project. Outcome: contractor-ready documents."),
    ],
  ),

  "security-operations": prof(
    [
      s("security-fundamentals", "Security fundamentals", 3, ["security", "cybersecurity", "threats", "defence", "risk"], ["owasp"], "Security analysts must understand threats and defences."),
      s("monitoring-analysis", "Monitoring and analysis", 3, ["monitoring", "siem", "logs", "alerts", "analysis", "detection"], [], "Detection is the analyst's core daily work."),
      s("incident-response", "Incident response", 2, ["incident response", "ir", "forensics", "containment", "eradication"], [], "When incidents happen, response quality determines impact."),
      s("networking-security", "Network security", 2, ["networks", "firewalls", "ids", "ips", "segmentation", "protocols"], [], "Networks are the attack surface most analysts defend."),
      s("documentation-sec", "Documentation and reporting", 2, ["documentation", "reports", "playbooks", "runbooks", "writing"], [], "Security work must be documented for continuity."),
      s("communication-sec", "Communication and escalation", 1, ["communication", "escalation", "stakeholders", "briefings"], [], "Analysts must communicate risk clearly to non-experts."),
    ],
    [
      q("so-alert", "monitoring-analysis", "Your SIEM fires 500 alerts daily, mostly false positives. What is the correct approach?", ["Ignore them all", "Tune detection rules, prioritise high-fidelity alerts and investigate systematically", "Disable the SIEM", "Alert on everything louder"], 1, "Alert fatigue kills SOCs; tuning is a continuous discipline."),
      q("so-incident", "incident-response", "You confirm ransomware encryption on a server. What is the FIRST action?", ["Reimage immediately", "Isolate the host to contain spread, then follow IR procedures", "Pay the ransom", "Restart and hope"], 1, "Containment first: stop spread before analysis or recovery."),
      q("so-phishing", "security-fundamentals", "A user reports a suspicious email asking for credentials. What should you verify?", ["The sender's name", "Sender domain, links, attachments and headers against known phishing patterns", "The email's font", "Whether it's Friday"], 1, "Phishing detection requires examining technical indicators, not surface cues."),
    ],
    [
      p("SIEM alert triage", "Beginner", ["monitoring-analysis", "security-fundamentals"], "Triage 20 sample SIEM alerts: classify true/false positive and document reasoning. Practises analysis; needs sample alerts. Outcome: accurate triage with documentation."),
      p("Phishing analysis", "Beginner", ["security-fundamentals", "documentation-sec"], "Analyse a phishing email sample: headers, links, indicators and write an awareness note. Practises detection; needs samples. Outcome: a phishing report."),
      p("IR tabletop exercise", "Intermediate", ["incident-response", "documentation-sec", "communication-sec"], "Run an incident response tabletop: ransomware scenario, roles, decisions, timeline. Practises IR; needs participants. Outcome: tested response procedures."),
      p("Network traffic analysis", "Intermediate", ["networking-security", "monitoring-analysis"], "Analyse packet captures or firewall logs for anomalies. Practises network analysis; needs sample data. Outcome: identified suspicious activity."),
      p("Detection rule development", "Expert", ["monitoring-analysis", "security-fundamentals", "documentation-sec"], "Write and test a detection rule for a specific attack technique. Practises detection engineering; needs SIEM access. Outcome: a deployed, tuned rule."),
      p("Incident report", "Expert", ["incident-response", "documentation-sec", "communication-sec"], "Write a complete incident report: timeline, impact, root cause, lessons learned. Practises documentation; needs a real or simulated incident. Outcome: a report stakeholders can act on."),
    ],
  ),

  /* industry-level fallbacks for remaining specs */
  "skilled-trades": prof(
    [
      s("trade-skill", "Core trade skill", 3, ["trade skills", "craft", "technique", "hands-on", "practical"], [], "Trades are learned by doing; technique is the foundation."),
      s("tools-equipment", "Tools and equipment", 3, ["tools", "equipment", "instruments", "machines", "maintenance"], [], "Tool mastery separates competent from excellent tradespeople."),
      s("safety-trade", "Safety", 2, ["safety", "ppe", "hazards", "regulations", "first aid"], [], "Trades work with hazards; safety knowledge saves lives."),
      s("materials-knowledge", "Materials knowledge", 2, ["materials", "products", "specifications", "standards", "quality"], [], "Knowing materials determines durable, correct work."),
      s("blueprints-reading", "Blueprints and specifications", 2, ["blueprints", "drawings", "specifications", "reading plans", "measurements"], [], "Reading plans correctly prevents costly errors."),
      s("customer-trade", "Customer service", 1, ["customer service", "communication", "estimates", "professionalism"], [], "Tradespeople serve customers; professionalism wins repeat work."),
    ],
    [
      q("tr-safety", "safety-trade", "You notice a hazard but finishing quickly matters to the client. What do you do?", ["Ignore it", "Stop, address the hazard properly, then continue — safety is never optional", "Do it faster anyway", "Blame the client"], 1, "No deadline justifies unsafe work."),
      q("tr-blueprint", "blueprints-reading", "A blueprint dimension conflicts with the site measurement. What is correct?", ["Guess", "Verify with the designer before proceeding — discrepancies must be resolved, not assumed", "Use the larger number", "Ignore it"], 1, "Conflicting information must be clarified before work proceeds."),
      q("tr-material", "materials-knowledge", "A client requests a cheaper material that won't meet the specification. What do you advise?", ["Use it", "Explain the performance difference honestly and let them decide with full information", "Refuse to work", "Use it secretly anyway"], 1, "Honest advice protects both the client and your reputation."),
    ],
    [
      p("Skill practice project", "Beginner", ["trade-skill", "tools-equipment"], "Complete a supervised practical project demonstrating your core skill. Practises technique; needs tools and supervision. Outcome: demonstrated competence."),
      p("Blueprint reading exercise", "Beginner", ["blueprints-reading", "materials-knowledge"], "Read and interpret a set of trade drawings; list materials and measurements. Practises plan reading; needs drawings. Outcome: accurate takeoff."),
      p("Safety audit", "Intermediate", ["safety-trade", "materials-knowledge"], "Conduct a safety audit of a work area or process and write recommendations. Practises safety; needs access. Outcome: a safety report."),
      p("Estimate preparation", "Intermediate", ["customer-trade", "blueprints-reading", "materials-knowledge"], "Prepare a detailed estimate for a job: materials, labour, time, contingencies. Practises estimating; needs a job. Outcome: a professional quote."),
      p("Specialisation course", "Expert", ["trade-skill", "tools-equipment", "safety-trade"], "Complete an advanced certification in a trade specialisation. Practises specialisation; needs a training provider. Outcome: a recognised qualification."),
      p("Contractor business setup", "Expert", ["customer-trade", "trade-skill", "safety-trade"], "Set up as a licensed contractor: registrations, insurance, contracts, quality standards. Practises business; needs trade qualifications. Outcome: a compliant contracting business."),
    ],
  ),

  "emerging-interdisciplinary": prof(
    [
      s("emerging-domain", "Domain expertise in emerging field", 3, ["emerging", "new field", "specialisation", "expertise", "knowledge"], [], "Emerging fields demand deep, current domain knowledge."),
      s("adaptability", "Adaptability and learning", 3, ["adaptability", "learning", "flexibility", "new tools", "unlearning"], [], "Emerging professions change constantly; learning speed is the advantage."),
      s("technical-skills-e", "Technical skills", 2, ["technical", "tools", "software", "methods", "platforms"], [], "New fields run on new tools and methods."),
      s("communication-e", "Communication and translation", 2, ["communication", "translation", "stakeholders", "writing", "presentation"], [], "Emerging fields must explain themselves to non-experts."),
      s("ethics-e", "Ethics and responsibility", 2, ["ethics", "responsibility", "impact", "fairness", "governance"], [], "New technologies create new ethical questions."),
      s("collaboration-e", "Collaboration across disciplines", 1, ["collaboration", "interdisciplinary", "teamwork", "networks"], [], "Emerging work is inherently interdisciplinary."),
    ],
    [
      q("em-adapt", "adaptability", "A tool you rely on is deprecated overnight. What is your response?", ["Give up", "Learn the replacement quickly, document the migration and help others adapt", "Complain online", "Stick with the old version"], 1, "Emerging fields reward those who adapt fastest."),
      q("em-ethics", "ethics-e", "A new technology you work with could harm users if misused. What do you do?", ["Ignore it", "Raise concerns, document risks and advocate for safeguards", "Maximise usage anyway", "Blame users"], 1, "Professional responsibility includes flagging foreseeable harm."),
      q("em-translate", "communication-e", "Your field's work confuses clients completely. What is the fix?", ["More jargon", "Translate to outcomes and plain language; meet people where they are", "Give up explaining", "Blame the clients"], 1, "Value is realised when others understand and can use it."),
    ],
    [
      p("Domain deep-dive", "Beginner", ["emerging-domain", "adaptability"], "Build deep expertise in one aspect of your emerging field through courses, projects and community. Practises domain knowledge; needs focus. Outcome: demonstrable expertise."),
      p("Tool mastery", "Beginner", ["technical-skills-e", "adaptability"], "Master the core tool or platform of your field through a structured learning path. Practises technical skills; needs the tool. Outcome: practical proficiency."),
      p("Case study analysis", "Intermediate", ["emerging-domain", "communication-e", "ethics-e"], "Analyse a real-world case in your field: what happened, what worked, what the implications are. Practises analysis; needs case access. Outcome: an insightful case write-up."),
      p("Stakeholder brief", "Intermediate", ["communication-e", "emerging-domain"], "Write a plain-language brief explaining your field's work to a non-expert decision-maker. Practises translation; needs expertise. Outcome: a brief that lands."),
      p("Original project", "Expert", ["emerging-domain", "technical-skills-e", "collaboration-e"], "Build an original project applying your field's methods to a real problem. Practises application; needs a problem. Outcome: a working contribution."),
      p("Thought leadership piece", "Expert", ["communication-e", "emerging-domain", "ethics-e"], "Write or present a thought-leadership piece on a key question in your field. Practises influence; needs expertise. Outcome: a published perspective."),
    ],
  ),

  "architecture-construction": prof(
    [
      s("construction-management-e", "Construction management", 3, ["construction", "management", "scheduling", "budget", "contractors", "site"], [], "Construction projects succeed or fail on management."),
      s("engineering-fundamentals", "Engineering fundamentals", 2, ["engineering", "structures", "materials", "physics", "maths"], [], "Construction managers need engineering literacy."),
      s("safety-construction", "Safety and compliance", 2, ["safety", "compliance", "regulations", "hazards", "inspection"], [], "Construction is dangerous; safety management is core."),
      s("cost-control", "Cost control", 2, ["costs", "estimates", "budgets", "contracts", "procurement"], [], "Projects live or die on cost control."),
      s("coordination", "Coordination and communication", 2, ["coordination", "communication", "stakeholders", "meetings", "documentation"], [], "Construction is the ultimate coordination problem."),
      s("quality-control", "Quality control", 1, ["quality", "inspection", "standards", "testing", "defects"], [], "Quality must be inspected, not assumed."),
    ],
    [
      q("ac-schedule", "construction-management-e", "A project is two weeks behind schedule. What is the best response?", ["Ignore it", "Analyse critical path, identify recoverable time and communicate revised plan", "Work weekends silently", "Blame subcontractors"], 1, "Schedule recovery requires critical path analysis and honest communication."),
      q("ac-safety", "safety-construction", "A subcontractor wants to skip safety harnesses to save time. What do you do?", ["Allow it", "Stop work, enforce safety requirements, document the violation", "Warn once", "Ignore it"], 1, "Safety violations stop work; no schedule justifies them."),
      q("ac-cost", "cost-control", "Material costs are 15% over budget mid-project. What is your action?", ["Continue and hope", "Analyse causes, renegotiate or value-engineer, and report to stakeholders", "Hide the overrun", "Blame the architect"], 1, "Cost overruns require immediate analysis and corrective action."),
    ],
    [
      p("Construction schedule", "Beginner", ["construction-management-e", "coordination"], "Create a construction schedule for a small project: activities, durations, dependencies. Practises scheduling; needs a project. Outcome: a workable schedule."),
      p("Site safety inspection", "Beginner", ["safety-construction", "quality-control"], "Conduct a site safety inspection and write a report with findings. Practises inspection; needs site access. Outcome: a safety report."),
      p("Budget tracking", "Intermediate", ["cost-control", "construction-management-e"], "Track a project budget: commitments, actuals, variance analysis. Practises cost control; needs financial data. Outcome: accurate cost reporting."),
      p("Subcontractor coordination", "Intermediate", ["coordination", "construction-management-e", "quality-control"], "Coordinate multiple subcontractors on a project: sequencing, interfaces, quality. Practises coordination; needs a project. Outcome: integrated delivery."),
      p("Change order management", "Expert", ["cost-control", "coordination", "construction-management-e"], "Manage a significant change order: assessment, pricing, approval, documentation. Practises change management; needs a real change. Outcome: a controlled change."),
      p("Project closeout", "Expert", ["quality-control", "cost-control", "construction-management-e"], "Manage project closeout: punch lists, documentation, handover, lessons learned. Practises completion; needs a finished project. Outcome: clean closeout."),
    ],
  ),

  "cybersecurity": prof(
    [
      s("security-operations-c", "Security operations", 3, ["security operations", "soc", "monitoring", "siem", "detection", "analysis"], [], "Security operations centres are the frontline of cyber defence."),
      s("threat-landscape", "Threat landscape", 3, ["threats", "attackers", "malware", "phishing", "ransomware", "apt"], [], "Understanding adversaries is essential to defending against them."),
      s("incident-response-c", "Incident response", 2, ["incident response", "ir", "forensics", "containment", "eradication"], [], "Incidents will happen; response determines impact."),
      s("network-security-c", "Network and infrastructure security", 2, ["networks", "firewalls", "segmentation", "hardening", "cloud security"], [], "Infrastructure security is the foundation."),
      s("compliance-security", "Compliance and governance", 2, ["compliance", "iso 27001", "gdpr", "policies", "risk management"], [], "Security operates within legal and regulatory frameworks."),
      s("communication-security", "Security communication", 1, ["communication", "awareness", "training", "briefings", "stakeholders"], [], "Security must be communicated to be effective."),
    ],
    [
      q("cy-alert", "security-operations-c", "Your SIEM generates 1000 alerts daily, 95% false positives. What is the correct approach?", ["Ignore them", "Tune detection rules, prioritise high-fidelity alerts and investigate systematically", "Disable alerting", "Hire more analysts only"], 1, "Alert fatigue is a design problem; tuning is continuous."),
      q("cy-incident", "incident-response-c", "You detect ransomware encrypting files on a server. What is the FIRST action?", ["Reimage immediately", "Isolate the host to contain spread, then follow IR procedures", "Pay the ransom", "Restart and hope"], 1, "Containment first: stop spread before analysis or recovery."),
      q("cy-phishing", "threat-landscape", "A user reports a suspicious email. What should you verify?", ["The sender's name", "Sender domain, links, attachments and headers against phishing patterns", "The email's font", "Whether it's Friday"], 1, "Phishing detection requires technical indicators, not surface cues."),
    ],
    [
      p("Threat analysis report", "Beginner", ["threat-landscape", "security-operations-c"], "Analyse a threat actor or attack technique and write an intelligence report. Practises threat analysis; needs research. Outcome: a usable threat report."),
      p("Security awareness training", "Beginner", ["communication-security", "threat-landscape"], "Create and deliver a phishing awareness session for staff. Practises security awareness; needs an audience. Outcome: measurably better detection."),
      p("Log analysis exercise", "Intermediate", ["security-operations-c", "incident-response-c"], "Analyse security logs for indicators of compromise and document findings. Practises log analysis; needs sample logs. Outcome: an IOC report."),
      p("IR tabletop exercise", "Intermediate", ["incident-response-c", "communication-security"], "Run an incident response tabletop: ransomware scenario, roles, decisions. Practises IR; needs participants. Outcome: tested procedures."),
      p("Detection engineering", "Expert", ["security-operations-c", "threat-landscape"], "Develop and tune detection rules for specific attack techniques. Practises detection engineering; needs SIEM access. Outcome: deployed detections."),
      p("Security programme review", "Expert", ["compliance-security", "network-security-c", "incident-response-c"], "Review and improve an organisation's security programme: policies, controls, incident readiness. Practises governance; needs access. Outcome: an improved security posture."),
    ],
  ),

  "engineering-manufacturing": prof(
    [
      s("engineering-design-e", "Engineering design", 3, ["design", "engineering", "cad", "analysis", "prototyping"], [], "Engineering design transforms concepts into functional products."),
      s("manufacturing-process", "Manufacturing processes", 3, ["manufacturing", "processes", "production", "quality", "machining"], [], "Manufacturing knowledge determines producibility and cost."),
      s("materials-e", "Materials science", 2, ["materials", "metals", "polymers", "composites", "properties"], [], "Material selection drives performance and manufacturability."),
      s("quality-engineering", "Quality engineering", 2, ["quality", "inspection", "testing", "standards", "defects", "tolerance"], [], "Quality must be engineered in, not inspected in."),
      s("project-engineering", "Project engineering", 2, ["projects", "planning", "scheduling", "budgets", "documentation"], [], "Engineering projects need planning and delivery discipline."),
      s("safety-engineering", "Safety engineering", 1, ["safety", "risk", "standards", "compliance", "reliability"], [], "Engineering must consider safety from design through operation."),
    ],
    [
      q("en-design", "engineering-design-e", "A design works in simulation but fails in physical testing. What is the likely cause?", ["Bad luck", "Simulation didn't capture real-world conditions: tolerances, materials, assembly, environment", "The simulation was wrong", "Test it harder"], 1, "The gap between simulation and reality is where engineering lessons live."),
      q("en-quality", "quality-engineering", "Defect rates spike after a supplier change. What is the correct response?", ["Ignore it", "Investigate root cause: incoming material inspection, process capability, supplier qualification", "Blame the supplier", "Increase inspection only"], 1, "Quality problems need root cause analysis, not just more inspection."),
      q("en-material", "materials-e", "A cheaper material is proposed for a critical component. What do you evaluate?", ["Just price", "Mechanical properties, fatigue life, corrosion resistance, manufacturability and total cost of ownership", "Colour", "Availability only"], 1, "Material selection is a systems decision, not a price decision."),
    ],
    [
      p("CAD design exercise", "Beginner", ["engineering-design-e", "materials-e"], "Design a part or assembly in CAD with proper constraints and documentation. Practises design; needs CAD software. Outcome: a parametric model."),
      p("Materials selection study", "Beginner", ["materials-e", "engineering-design-e"], "Select materials for a component based on requirements and constraints. Practises material selection; needs a design brief. Outcome: a justified material choice."),
      p("Process analysis", "Intermediate", ["manufacturing-process", "quality-engineering"], "Analyse a manufacturing process for bottlenecks, waste and quality risks. Practises process engineering; needs process access. Outcome: an improvement plan."),
      p("Tolerance analysis", "Intermediate", ["quality-engineering", "engineering-design-e"], "Perform a tolerance stack-up analysis for an assembly. Practises quality engineering; needs drawings. Outcome: a tolerance analysis."),
      p("Design for manufacturing", "Expert", ["manufacturing-process", "engineering-design-e", "materials-e"], "Redesign a component for manufacturability: cost, assembly, materials, quality. Practises DFM; needs a design. Outcome: a producible design."),
      p("Engineering project", "Expert", ["project-engineering", "engineering-design-e", "quality-engineering"], "Manage a complete engineering project: design, prototyping, testing, documentation. Practises project engineering; needs a project. Outcome: a delivered product."),
    ],
  ),
};
