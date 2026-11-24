import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "data-governance": prof(
    [
      s("data-quality", "Data quality and stewardship", 3, ["data quality", "data stewardship", "data governance", "data lineage"], [], "Decisions are only as good as the data behind them; governance protects that."),
      s("privacy-compliance", "Privacy and compliance", 3, ["privacy", "gdpr", "dpdp", "compliance", "data protection"], [], "Personal data handling is regulated; mistakes carry legal consequences."),
      s("sql-data", "SQL and data analysis", 2, ["sql", "data analysis", "excel", "dashboards"], ["postgres-tutorial", "excel-help"], "Governance work requires querying and profiling real data."),
      s("metadata", "Metadata and data dictionaries", 2, ["metadata", "data dictionary", "data catalog", "lineage"], [], "Shared definitions prevent teams measuring the same thing differently."),
      s("ethics-ai", "Ethics and bias in data", 2, ["ethics", "bias", "fairness", "algorithmic accountability"], [], "Data systems can encode and amplify harm; governance must anticipate it."),
      s("communication", "Stakeholder communication", 1, ["communication", "policy writing", "training", "documentation"], [], "Governance succeeds through influence, not just rules."),
    ],
    [
      q("dg-consent", "privacy-compliance", "A product team wants to use customer emails for a new marketing campaign. What must happen first?", ["Just use them", "Verify a lawful basis and consent/notice under applicable law", "Ask the CEO informally", "Delete all emails"], 1, "Using personal data requires a documented lawful basis; consent is one of them."),
      q("dg-quality", "data-quality", "Two teams report different 'active user' numbers. What is the root cause?", ["Maths error", "No shared definition/metric — a governance gap", "Different time zones only", "The database is broken"], 1, "Metric inconsistency is almost always a definition problem, fixed by governance."),
      q("dg-bias", "ethics-ai", "A hiring model trained on historical hires scores women lower. What is the appropriate response?", ["Deploy anyway; history is objective", "Investigate bias in training data and outcomes before any deployment", "Remove gender from the data silently", "Blame the candidates"], 1, "Historical data can encode past discrimination; models must be audited for disparate impact."),
    ],
    [
      p("Data quality audit", "Beginner", ["data-quality", "sql-data"], "Audit a dataset for missing values, duplicates and inconsistent formats; write a findings report. Practises profiling and documentation; needs a sample dataset. Outcome: a documented quality report."),
      p("Privacy notice review", "Beginner", ["privacy-compliance", "communication"], "Review a real privacy policy or consent flow and identify gaps against key principles. Practises regulatory literacy; needs a public policy. Outcome: a gap list with recommendations."),
      p("Metric dictionary entry", "Intermediate", ["metadata", "communication", "data-quality"], "Write dictionary entries for five business metrics with definitions, owners and edge cases. Practises governance documentation; needs stakeholder input. Outcome: definitions teams can actually agree on."),
      p("Bias audit of a dataset", "Intermediate", ["ethics-ai", "data-quality", "sql-data"], "Analyse a public dataset for demographic skews and document where a model could produce unfair outcomes. Practises fairness analysis; needs a dataset and SQL/Python. Outcome: a fairness assessment report."),
      p("Data governance framework", "Expert", ["data-quality", "metadata", "privacy-compliance", "communication"], "Draft a lightweight governance framework for a small organisation: roles, policies, quality checks and escalation. Practises governance design; needs organisational context. Outcome: an adoptable policy pack."),
      p("Incident response tabletop", "Expert", ["privacy-compliance", "communication", "ethics-ai"], "Run a tabletop exercise for a simulated data breach: roles, timeline, notifications and lessons. Practises crisis governance; needs participants. Outcome: a tested response plan."),
    ],
  ),
};
