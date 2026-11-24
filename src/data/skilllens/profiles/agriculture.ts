import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "crop-agriculture": prof(
    [
      s("crop-science", "Crop science and agronomy", 3, ["crops", "agronomy", "crop rotation", "varieties", "yield"], [], "Yield is biology plus management; understanding crop physiology drives every decision."),
      s("soil-water", "Soil health and water management", 3, ["soil", "irrigation", "water management", "fertilizer", "soil testing"], [], "Soil and water are the two inputs that decide both yield and sustainability."),
      s("pest-management", "Pest and disease management", 2, ["pests", "diseases", "ipm", "pesticides", "biological control"], [], "Pest pressure is managed, not eliminated; wrong choices create resistance and residue problems."),
      s("farm-economics", "Farm economics and record keeping", 2, ["farm economics", "costs", "records", "profitability", "subsidies"], ["excel-help"], "A farm is a business; unrecorded costs make good farming unprofitable."),
      s("mechanization", "Farm mechanisation and equipment", 2, ["tractors", "equipment", "mechanisation", "maintenance", "precision ag"], [], "Machinery saves labour and sets timeliness; downtime is expensive at harvest."),
      s("safety-environment", "Farm safety and environmental practice", 1, ["safety", "pesticide safety", "environment", "runoff", "compliance"], [], "Agrochemicals and machinery carry real hazards; safe practice protects people and land."),
    ],
    [
      q("ca-soil", "soil-water", "A field shows poor yields despite adequate fertiliser. What is the best first diagnostic step?", ["Add more fertiliser", "Test the soil: pH, organic matter, nutrients and drainage before changing inputs", "Plant a different crop blindly", "Irrigate more"], 1, "Diagnose before prescribing; yield problems have many causes and fertiliser fixes only one."),
      q("ca-pest", "pest-management", "A pest appears on 10% of plants. What is the IPM-correct first response?", ["Spray the whole field immediately", "Identify the pest, check thresholds and beneficials, and choose the least disruptive control", "Ignore it", "Burn the field"], 1, "Integrated pest management starts with identification and thresholds, not automatic spraying."),
      q("ca-records", "farm-economics", "A farmer cannot say which crop was most profitable last year. What is missing?", ["Luck", "Cost and yield records per crop — without them, decisions are guesswork", "Bigger land", "New machinery"], 1, "Farm profitability requires per-crop costing; memory is not a ledger."),
    ],
    [
      p("Soil sampling plan", "Beginner", ["soil-water", "crop-science"], "Design a soil sampling plan for a 2-acre plot: grid, depth, lab tests and interpretation sheet. Practises soil diagnostics; needs a field or simulated map. Outcome: a sampling map with lab order."),
      p("Crop calendar", "Beginner", ["crop-science", "farm-economics"], "Build a season calendar for one crop: sowing, inputs, irrigation, pest watch and harvest with costs. Practises planning; needs local agronomy data. Outcome: a usable season plan."),
      p("Pest scouting log", "Intermediate", ["pest-management", "crop-science"], "Scout a field weekly for two weeks: identify pests/weeds, count incidence and log against thresholds. Practises field monitoring; needs a field. Outcome: a scouting log with threshold decisions."),
      p("Farm budget model", "Intermediate", ["farm-economics", "mechanization"], "Build a per-acre budget for one crop: inputs, labour, machinery hire, expected yield and break-even price. Practises farm economics; needs local prices. Outcome: a break-even analysis."),
      p("Irrigation scheduling plan", "Expert", ["soil-water", "crop-science", "mechanization"], "Design an irrigation schedule for a crop using soil moisture, weather and growth stage. Practises water management; needs field and weather data. Outcome: a schedule with water-budget justification."),
      p("Farm enterprise review", "Expert", ["farm-economics", "crop-science", "safety-environment"], "Review a whole-farm enterprise: gross margins per crop, risk exposure and one improvement plan. Practises enterprise management; needs farm records. Outcome: a reviewed enterprise plan."),
    ],
  ),

  "animal-sciences": prof(
    [
      s("animal-health", "Animal health and welfare", 3, ["animal health", "veterinary basics", "disease", "welfare", "biosecurity"], [], "Animal health is both an ethical duty and the foundation of any livestock enterprise."),
      s("nutrition-feeding", "Animal nutrition and feeding", 3, ["nutrition", "feed", "ration", "fodder", "feed conversion"], [], "Feed is the largest cost in animal production; ration quality decides growth and output."),
      s("breeding-reproduction", "Breeding and reproduction", 2, ["breeding", "reproduction", "artificial insemination", "genetics", "herd management"], [], "Genetic improvement compounds over generations; breeding decisions are long-term investments."),
      s("housing-management", "Housing and farm management", 2, ["housing", "sheds", "manure", "biosecurity", "record keeping"], [], "Housing affects health, stress and labour; good management is invisible until it fails."),
      s("species-knowledge", "Species-specific knowledge", 2, ["livestock", "poultry", "dairy", "fish", "species requirements"], [], "Cattle, poultry, fish and goats have different physiologies; generalities kill."),
      s("food-safety", "Food safety and quality", 1, ["food safety", "milk quality", "traceability", "hygiene", "standards"], [], "Produce leaving the farm must meet standards; contamination starts at the source."),
    ],
    [
      q("an-disease", "animal-health", "Several animals show reduced feed intake and mild fever. What is the correct first action?", ["Wait a week", "Isolate affected animals, check temperature/vitals, notify the vet and review biosecurity", "Sell them quickly", "Change the feed brand"], 1, "Early isolation and professional assessment prevent herd-level outbreaks."),
      q("an-feed", "nutrition-feeding", "Dairy milk yield drops across the herd after a feed change. What do you investigate first?", ["The cows' mood", "Feed quality, ration balance, water access and any mould/toxin contamination", "The milking machine colour", "Market prices"], 1, "Nutrition problems are diagnosed through feed and water first."),
      q("an-biosecurity", "animal-health", "A neighbour reports foot-and-mouth symptoms nearby. What should a farm do?", ["Continue normal operations", "Enforce strict biosecurity: restrict visitors/vehicles, review protocols and follow official advisories", "Bring in more animals", "Ignore it; it is far away"], 1, "Biosecurity is the first and cheapest defence against reportable disease."),
    ],
    [
      p("Herd health record", "Beginner", ["animal-health", "housing-management"], "Create a health record system for a small herd: ID, vaccinations, treatments and outcomes. Practises record keeping; needs a notebook or sheet. Outcome: a usable herd health file."),
      p("Feed inventory and cost", "Beginner", ["nutrition-feeding", "housing-management"], "Inventory current feed, compute cost per animal per day and flag shortages. Practises feed costing; needs feed tags and prices. Outcome: a feed cost sheet."),
      p("Body condition scoring", "Intermediate", ["animal-health", "nutrition-feeding"], "Learn and apply body condition scoring to five animals, then adjust rations accordingly. Practises hands-on assessment; needs animals and a chart. Outcome: scored animals with ration notes."),
      p("Biosecurity protocol", "Intermediate", ["animal-health", "housing-management", "food-safety"], "Write a biosecurity protocol for a farm entrance: visitors, vehicles, equipment and new animals. Practises disease prevention; needs farm layout. Outcome: an enforceable protocol."),
      p("Breeding plan", "Expert", ["breeding-reproduction", "species-knowledge", "animal-health"], "Design a one-year breeding plan: selection criteria, mating method, expected outcomes and records. Practises breeding management; needs herd data. Outcome: a plan with measurable targets."),
      p("Farm waste and manure plan", "Expert", ["housing-management", "food-safety", "animal-health"], "Design a manure/waste management plan: storage, application timing and nutrient recovery. Practises environmental management; needs farm size data. Outcome: a compliant waste plan."),
    ],
  ),

  "environment-sustainability": prof(
    [
      s("environmental-science", "Environmental science fundamentals", 3, ["environment", "ecology", "pollution", "ecosystems", "impact assessment"], [], "Environmental work is applied ecology; without the science, recommendations are guesses."),
      s("impact-assessment", "Environmental impact assessment", 3, ["eia", "impact assessment", "baseline", "mitigation", "compliance"], [], "Projects are permitted or blocked on documented impact analysis."),
      s("regulations-compliance", "Environmental regulations and compliance", 2, ["regulations", "pollution control", "consent", "standards", "legal"], ["data-gov-in"], "Compliance is the operating constraint; knowing the rules prevents violations and delays."),
      s("data-monitoring", "Monitoring and data analysis", 2, ["monitoring", "sampling", "data analysis", "gis", "reporting"], ["khan-stats", "pandas"], "Environmental claims need data; monitoring turns opinion into evidence."),
      s("stakeholder-engagement", "Stakeholder engagement", 2, ["stakeholders", "consultation", "community", "communication", "grievance"], [], "Environmental decisions involve communities and regulators; engagement determines whether projects survive."),
      s("sustainability-strategy", "Sustainability strategy", 1, ["sustainability", "esg", "carbon", "circular economy", "strategy"], [], "Sustainability is now a business function; strategy turns compliance into advantage."),
    ],
    [
      q("es-eia", "impact-assessment", "A proposed factory would discharge effluent near a river used for irrigation. What is the required process?", ["Build first, test later", "Baseline study, impact assessment, mitigation design and regulatory consent before construction", "Ask the villagers verbally", "Ignore it; rivers dilute"], 1, "Environmental clearance is a documented process; skipping baseline makes mitigation impossible."),
      q("es-sample", "data-monitoring", "Air quality readings spike near a construction site. What should you verify first?", ["The colour of the sky", "Sampling method validity, instrument calibration and meteorological conditions before attributing the source", "Blame the wind", "Delete the data"], 1, "Data quality precedes conclusions; a bad sample creates a false crisis."),
      q("es-compliance", "regulations-compliance", "A client asks you to 'interpret' a regulation loosely to avoid a costly upgrade. What is right?", ["Comply with the request", "Explain the actual requirement, the risk of non-compliance and lawful alternatives", "Quit without comment", "Report them anonymously"], 1, "Professional integrity means honest interpretation, not creative evasion."),
    ],
    [
      p("Local pollution audit", "Beginner", ["environmental-science", "data-monitoring"], "Identify three pollution sources in your locality and document observations with photos/notes. Practises environmental observation; needs a notebook. Outcome: a locality pollution map."),
      p("Simple water test", "Beginner", ["data-monitoring", "environmental-science"], "Test a water sample for pH and turbidity using available kits and interpret the result. Practises field measurement; needs a kit. Outcome: a documented test result with context."),
      p("EIA screening note", "Intermediate", ["impact-assessment", "regulations-compliance"], "Write an EIA screening note for a hypothetical small project: potential impacts, sensitive receptors and whether full EIA is needed. Practises screening; needs project details. Outcome: a screening memo."),
      p("Monitoring dashboard", "Intermediate", ["data-monitoring", "environmental-science"], "Build a simple dashboard tracking one environmental indicator (air quality, water quality, waste) over time from public data. Practises data communication; needs public datasets. Outcome: a dashboard with trend commentary."),
      p("Stakeholder consultation plan", "Expert", ["stakeholder-engagement", "impact-assessment", "sustainability-strategy"], "Design a stakeholder consultation plan for a contested project: who, how, what questions and how inputs change the design. Practises engagement; needs a real or simulated project. Outcome: a consultation plan with grievance mechanism."),
      p("Sustainability report section", "Expert", ["sustainability-strategy", "data-monitoring", "regulations-compliance"], "Write the environmental section of a sustainability report for a company: metrics, targets, initiatives and honest gaps. Practises ESG reporting; needs company data. Outcome: a report-ready section."),
    ],
  ),
};
