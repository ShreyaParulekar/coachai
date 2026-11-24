import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "banking-operations": prof(
    [
      s("banking-products", "Banking products and services", 3, ["banking", "deposits", "loans", "accounts", "products"], [], "Frontline and mid-office roles must explain and apply banking products accurately."),
      s("compliance-kyc", "Compliance and KYC", 3, ["kyc", "aml", "compliance", "regulations", "due diligence"], [], "Regulated banking makes compliance knowledge non-negotiable."),
      s("customer-service", "Customer service and relationship management", 3, ["customer service", "relationship management", "sales", "communication"], [], "Banking is a trust business delivered through people."),
      s("payments", "Payments and settlements", 2, ["payments", "settlements", "transfers", "clearing"], [], "Payment operations require precision and deadline discipline."),
      s("spreadsheet", "Spreadsheet and reporting", 2, ["excel", "spreadsheets", "reports", "reconciliation"], ["excel-help"], "Daily operations run on accurate records and reconciliations."),
      s("risk-awareness", "Risk and fraud awareness", 2, ["risk", "fraud", "security", "audit"], [], "Bank staff are the first line against fraud and operational risk."),
    ],
    [
      q("bk-kyc", "compliance-kyc", "A customer cannot produce standard KYC documents. What is the correct action?", ["Open the account anyway", "Follow the bank's documented fallback/KYC escalation process", "Ignore the requirement", "Close all accounts"], 1, "KYC has defined escalation paths; improvisation is itself a compliance breach."),
      q("bk-fraud", "risk-awareness", "A customer asks to transfer money to a 'known' overseas account urgently. What raises suspicion?", ["Nothing", "Unusual urgency, new payee and pressure to bypass checks", "The customer is polite", "It is below ₹10,000"], 1, "Social-engineering red flags matter more than amount alone."),
      q("bk-product", "banking-products", "A customer asks which deposit gives best returns with full liquidity. What do you explain?", ["Only fixed deposits", "Compare liquidity, tenure, rates and tax treatment honestly", "Whatever pays the bank most", "Cryptocurrency"], 1, "Good advice matches the product to the customer's actual need."),
    ],
    [
      p("Product comparison sheet", "Beginner", ["banking-products", "spreadsheet"], "Compare three deposit products on rate, tenure, liquidity and penalties in a clear table. Practises product knowledge and clear communication; needs product documents. Outcome: a sheet a customer could use."),
      p("KYC checklist walkthrough", "Beginner", ["compliance-kyc", "customer-service"], "Walk through a real or sample onboarding checklist, identifying each document and failure point. Practises compliance literacy; needs a checklist. Outcome: a documented onboarding guide."),
      p("Complaint resolution case", "Intermediate", ["customer-service", "risk-awareness", "banking-products"], "Role-play and document resolving a complex customer complaint end to end. Practises service recovery and empathy; needs a scenario. Outcome: a resolution log with lessons."),
      p("Reconciliation exercise", "Intermediate", ["spreadsheet", "payments", "risk-awareness"], "Reconcile a week's transactions against statements and investigate discrepancies. Practises accuracy under pressure; needs sample data. Outcome: a clean reconciliation with documented breaks."),
      p("Fraud awareness session", "Expert", ["risk-awareness", "compliance-kyc", "customer-service"], "Design and deliver a 30-minute fraud-awareness session for branch staff with real scam patterns. Practises training and risk communication; needs current fraud examples. Outcome: a session staff rate as useful."),
      p("Branch ops improvement", "Expert", ["spreadsheet", "customer-service", "risk-awareness"], "Analyse a branch's daily operations, find bottlenecks and propose a process improvement with metrics. Practises operations thinking; needs observation access. Outcome: an improvement proposal with projected impact."),
    ],
  ),

  "accounting-audit": prof(
    [
      s("accounting-standards", "Accounting standards and bookkeeping", 3, ["accounting", "bookkeeping", "gaap", "ind-as", "financial statements"], ["excel-help"], "Accurate books are the foundation of every finance role."),
      s("financial-statements", "Financial statement analysis", 3, ["balance sheet", "p&l", "cash flow", "ratios", "analysis"], [], "Statements tell the story of a business; reading them is the core skill."),
      s("tax", "Taxation", 2, ["tax", "gst", "income tax", "tds", "compliance"], [], "Tax rules are detailed and change; errors are costly."),
      s("audit", "Audit and controls", 2, ["audit", "internal controls", "reconciliation", "testing"], [], "Auditors verify that reported numbers can be trusted."),
      s("software", "Accounting software", 2, ["tally", "zoho books", "quickbooks", "sap", "accounting software"], [], "Modern accounting runs on dedicated software, not just ledgers."),
      s("attention", "Attention to detail", 2, ["attention to detail", "accuracy", "reconciliation", "documentation"], [], "Finance errors compound quietly; precision is a professional virtue."),
    ],
    [
      q("ac-balance", "accounting-standards", "Assets exceed liabilities plus equity on a trial balance. What does this mean?", ["Nothing is wrong", "There is an error somewhere in recording or posting", "The company is profitable", "Delete the balance sheet"], 1, "The accounting equation must always balance; an imbalance signals an error."),
      q("ac-audit", "audit", "During audit you find a payment authorised without supporting invoice. What is this?", ["Normal practice", "A control deficiency to report", "A rounding difference", "A bonus"], 1, "Missing documentation breaks the audit trail and indicates weak controls."),
      q("ac-tax", "tax", "A client asks you to 'adjust' entries to reduce tax liability illegally. What do you do?", ["Comply silently", "Refuse, explain the legal risk and suggest lawful tax planning", "Report them to the police immediately", "Resign without comment"], 1, "Illegal tax evasion advice endangers your licence; lawful planning is the alternative."),
    ],
    [
      p("Bookkeeping setup", "Beginner", ["accounting-standards", "software"], "Set up books for a small business or club: chart of accounts, categories and monthly close routine. Practises bookkeeping fundamentals; needs accounting software. Outcome: clean monthly records."),
      p("Ratio analysis sheet", "Beginner", ["financial-statements", "attention"], "Compute key ratios for a public company across three years and explain the trend. Practises statement analysis; needs annual reports. Outcome: a ratio commentary."),
      p("GST/TDS compliance checklist", "Intermediate", ["tax", "attention", "accounting-standards"], "Prepare a compliance calendar and checklist for a small business covering GST, TDS and filings. Practises tax operations; needs current rules. Outcome: a usable compliance pack."),
      p("Internal control review", "Intermediate", ["audit", "attention", "accounting-standards"], "Review a small organisation's payment and inventory controls and recommend three improvements. Practises control evaluation; needs process access. Outcome: a controls report."),
      p("Audit simulation", "Expert", ["audit", "financial-statements", "attention"], "Perform a mock audit of sample transactions: vouching, tracing and reporting exceptions. Practises audit technique; needs sample ledgers. Outcome: a working audit file."),
      p("Financial statements package", "Expert", ["financial-statements", "accounting-standards", "software"], "Prepare a complete set of financial statements with notes for a fictional company. Practises full-cycle accounting; needs the trial balance. Outcome: statements ready for review."),
    ],
  ),

  "economics-research": prof(
    [
      s("economic-thinking", "Economic reasoning", 3, ["economics", "microeconomics", "macroeconomics", "markets"], ["khan-academy"], "Economics is a way of thinking about choices under scarcity."),
      s("data-analysis-econ", "Data analysis for economics", 3, ["statistics", "data analysis", "excel", "python", "regression"], ["khan-stats", "pandas"], "Modern economics is empirical; analysis skills are essential."),
      s("policy-literacy", "Policy and institutions", 2, ["policy", "institutions", "governance", "public economics"], [], "Economic advice must understand how policy actually works."),
      s("research-writing", "Research and writing", 2, ["research", "writing", "reports", "literature"], [], "Economic findings must be communicated rigorously."),
      s("mathematics", "Mathematical tools", 2, ["maths", "calculus", "algebra", "models"], ["khan-linear-algebra"], "Economic models are mathematical objects; fluency helps."),
      s("domain-context", "Sector and country context", 1, ["india economy", "sectors", "trade", "development"], [], "Local context separates relevant analysis from textbook answers."),
    ],
    [
      q("ec-opportunity", "economic-thinking", "A government subsidises electric vehicles. What is the most likely first-order effect?", ["Nothing", "Higher EV demand and production, with fiscal cost", "Instant universal adoption", "Lower oil prices forever"], 1, "Subsidies shift incentives; effects ripple through demand, supply and budgets."),
      q("ec-data", "data-analysis-econ", "Inflation data shows a spike but your model says it is transitory. What do you check?", ["Ignore it", "Data revisions, base effects, supply shocks and alternative indicators", "Change the chart colours", "Wait ten years"], 1, "Good economists stress-test data and models against alternative explanations."),
      q("ec-policy", "policy-literacy", "A policy aims to help the poor but raises prices for essentials. What is the analytical response?", ["Declare success", "Analyse incidence: who gains, who loses, and design compensating measures", "Deny the price rise", "Blame the poor"], 1, "Policy evaluation asks who actually bears the cost, not just stated intent."),
    ],
    [
      p("Indicator dashboard", "Beginner", ["data-analysis-econ", "economic-thinking"], "Build a dashboard of 3-4 economic indicators (inflation, GDP, unemployment) with commentary. Practises data literacy; needs public data sources. Outcome: a monthly briefing."),
      p("Elasticity exercise", "Beginner", ["economic-thinking", "mathematics"], "Estimate how demand for a product responds to price using real data; write a short note. Practises applied microeconomics; needs a dataset. Outcome: an elasticity memo."),
      p("Policy brief", "Intermediate", ["policy-literacy", "research-writing", "economic-thinking"], "Write a 1,500-word policy brief on a current economic issue with evidence. Practises policy analysis; needs sources. Outcome: a brief decision-makers could read."),
      p("Empirical replication", "Intermediate", ["data-analysis-econ", "research-writing", "mathematics"], "Replicate a published economic result on Indian data and document differences. Practises empirical methods; needs the paper and data. Outcome: a replication report."),
      p("Economic forecast model", "Expert", ["data-analysis-econ", "mathematics", "domain-context"], "Build a simple forecasting model for a sector with documented assumptions and back-testing. Practises modelling; needs historical data. Outcome: a forecast with confidence intervals."),
      p("Research paper draft", "Expert", ["research-writing", "data-analysis-econ", "policy-literacy"], "Write a full research paper: question, literature, method, results, policy implications. Practises research end to end; needs months of work. Outcome: a submittable paper."),
    ],
  ),
};
