import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "business-operations": prof(
    [
      s("process-analysis", "Process analysis and improvement", 3, ["process improvement", "operations", "efficiency", "workflow"], [], "Operations roles exist to find and remove friction in how work flows."),
      s("data-analysis", "Spreadsheet and data analysis", 3, ["excel", "spreadsheets", "data analysis", "reporting", "sql"], ["excel-help", "postgres-tutorial"], "Operational decisions run on numbers; spreadsheets are the universal tool."),
      s("stakeholder-management", "Stakeholder management", 3, ["stakeholders", "communication", "negotiation", "influence"], [], "Operations succeeds by aligning people with competing priorities."),
      s("project-coordination", "Project coordination", 2, ["project management", "coordination", "scheduling", "tracking"], [], "Most operational work is delivered through other people and timelines."),
      s("problem-solving", "Structured problem solving", 2, ["problem solving", "root cause", "frameworks", "analysis"], [], "Recurring problems need root-cause fixes, not one-off heroics."),
      s("domain-knowledge", "Business domain knowledge", 2, ["business", "industry", "finance basics", "metrics"], [], "Operations quality depends on understanding how the business makes money."),
    ],
    [
      q("bo-bottleneck", "process-analysis", "A team misses deadlines every sprint. What is the best first step?", ["Hire more people", "Map the actual workflow and find where work piles up", "Work weekends", "Change the project name"], 1, "You cannot fix a bottleneck you have not located; mapping reveals it."),
      q("bo-stakeholder", "stakeholder-management", "Sales promises a feature engineering says is impossible this quarter. What do you do?", ["Side with sales to keep them happy", "Surface the trade-off clearly and help negotiate scope or timeline", "Tell engineering to try harder", "Cancel the feature silently"], 1, "Transparent trade-off communication lets stakeholders decide with facts."),
      q("bo-metrics", "data-analysis", "A manager asks 'how is the team doing?'. Which answer is most useful?", ["It feels fine", "A small set of consistent metrics over time with context", "Everyone is busy", "Ask the loudest person"], 1, "Consistent metrics over time reveal trends; anecdotes reveal nothing."),
    ],
    [
      p("Process mapping exercise", "Beginner", ["process-analysis", "stakeholder-management"], "Map a real process you use (expense claims, leave requests) and identify three friction points. Practises process thinking; needs interviews or observation. Outcome: a current-state map with recommendations."),
      p("Ops dashboard", "Beginner", ["data-analysis", "domain-knowledge"], "Build a spreadsheet dashboard tracking 3-5 operational metrics for a team or club. Practises data skills; needs real data. Outcome: a dashboard reviewed weekly."),
      p("Vendor comparison", "Intermediate", ["data-analysis", "stakeholder-management", "domain-knowledge"], "Compare three vendors for a service on cost, capability and risk; write a recommendation. Practises analysis and influence; needs quotes and criteria. Outcome: a decision document."),
      p("Cross-team project", "Intermediate", ["project-coordination", "stakeholder-management", "process-analysis"], "Coordinate a small cross-team initiative end to end: plan, dependencies, risks and retro. Practises delivery coordination; needs a real project. Outcome: a delivered initiative with retrospective."),
      p("Operating rhythm design", "Expert", ["process-analysis", "stakeholder-management", "domain-knowledge"], "Design a weekly/monthly operating cadence for a business unit: meetings, metrics, decisions and owners. Practises operating-model design; needs org context. Outcome: a cadence the team adopts."),
      p("Cost reduction analysis", "Expert", ["data-analysis", "process-analysis", "problem-solving"], "Find and quantify savings opportunities in a real budget or process, with an implementation plan. Practises financial analysis; needs access to data. Outcome: a business case with projected savings."),
    ],
  ),

  "entrepreneurship": prof(
    [
      s("opportunity-spotting", "Opportunity identification", 3, ["opportunities", "market gaps", "problem finding", "ideation"], [], "Startups begin with problems worth solving, not solutions looking for problems."),
      s("business-model", "Business model design", 3, ["business model", "canvas", "pricing", "unit economics"], [], "A venture fails without a model that creates and captures value."),
      s("execution", "Execution and delivery", 3, ["execution", "building", "shipping", "focus"], [], "Ideas are cheap; consistent delivery under uncertainty is the job."),
      s("customer-discovery", "Customer discovery", 2, ["customer discovery", "interviews", "validation", "pmf"], ["nngroup"], "Talking to customers early prevents building the wrong thing."),
      s("fundraising", "Fundraising basics", 2, ["fundraising", "pitch", "equity", "runway"], [], "Capital extends runway; understanding dilution and terms protects founders."),
      s("resilience", "Resilience and adaptability", 2, ["resilience", "pivoting", "ambiguity", "grit"], [], "Startups are a sequence of uncertain bets; adaptability wins."),
      s("communication", "Communication and pitching", 2, ["communication", "pitching", "storytelling", "negotiation"], [], "Ventures are sold constantly: to customers, hires, investors and partners."),
    ],
    [
      q("en-validation", "customer-discovery", "You have a product idea. What should you do first?", ["Build it fully", "Interview potential customers about the problem before building", "Register the company", "Hire a sales team"], 1, "Problem validation precedes solution building; assumptions kill startups."),
      q("en-pivot", "resilience", "Your product has 90 days of runway and no traction. What is the best move?", ["Keep building the same thing", "Talk to churned users, identify the real problem and pivot or stop honestly", "Blame the market", "Double the marketing spend"], 1, "Evidence-driven pivots or honest shutdowns beat denial."),
      q("en-unit-economics", "business-model", "Revenue per customer is ₹500/month but acquisition cost is ₹8,000. What does this tell you?", ["Scale immediately", "The model is broken: payback exceeds viable lifetime value", "Raise prices randomly", "Ignore it"], 1, "Unit economics must work before growth makes losses bigger."),
    ],
    [
      p("Problem interview set", "Beginner", ["customer-discovery", "opportunity-spotting"], "Interview five people about a problem you suspect exists; write up findings. Practises discovery; needs a notebook. Outcome: validated or killed assumptions."),
      p("Lean canvas", "Beginner", ["business-model", "opportunity-spotting"], "Fill a lean canvas for a venture idea, then attack your own assumptions. Practises model design; needs a whiteboard. Outcome: a one-page business hypothesis."),
      p("Landing page test", "Intermediate", ["customer-discovery", "execution", "business-model"], "Build a landing page for an idea and measure real sign-ups or waitlist joins. Practises validation; needs a domain and traffic. Outcome: demand evidence, not opinions."),
      p("Financial model", "Intermediate", ["business-model", "fundraising", "communication"], "Build a 2-year financial model: revenue drivers, costs, runway and break-even. Practises modelling and financial communication; needs spreadsheet skills. Outcome: a model investors could interrogate."),
      p("Pitch deck and rehearsal", "Expert", ["fundraising", "communication", "business-model"], "Write and rehearse a 10-slide pitch for your venture to critical listeners. Practises fundraising communication; needs feedback partners. Outcome: a deck that survives hard questions."),
      p("90-day venture plan", "Expert", ["execution", "business-model", "resilience", "customer-discovery"], "Plan a 90-day experiment sequence: hypotheses, metrics, kill criteria and resource needs. Practises venture execution; needs a real idea. Outcome: a disciplined plan you can run."),
    ],
  ),

  /* placeholder removed */
};
