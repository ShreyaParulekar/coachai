import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "freelance-creative": prof(
    [
      s("client-management", "Client management", 3, ["clients", "communication", "scope", "negotiation", "expectations"], [], "Freelancers succeed or fail on client management."),
      s("specialist-skill", "Specialist craft", 3, ["craft", "skills", "portfolio", "deliverables", "quality"], [], "Freelance income depends on demonstrable expertise."),
      s("pricing", "Pricing and business", 3, ["pricing", "rates", "invoicing", "contracts", "business"], [], "Freelancing is a business; pricing determines survival."),
      s("self-promotion", "Self-promotion", 2, ["marketing", "portfolio", "networking", "personal brand", "proposals"], [], "Clients cannot hire what they cannot find."),
      s("project-management", "Project management", 2, ["project management", "deadlines", "organising", "time management"], [], "Multiple clients require disciplined delivery."),
      s("financial", "Financial management", 1, ["finance", "taxes", "invoicing", "cash flow", "savings"], [], "Freelancers manage their own finances and taxes."),
    ],
    [
      q("fr-scope", "client-management", "A client asks for one more thing beyond the agreed scope. What do you do?", ["Do it free", "Explain it is out of scope and offer a change order or separate quote", "Refuse rudely", "Absorb the cost silently"], 1, "Scope creep kills freelancers; boundaries must be explicit and priced."),
      q("fr-price", "pricing", "A client balks at your rate but offers exposure. What is correct?", ["Accept exposure", "Price on value delivered; exposure does not pay rent", "Lower rate permanently", "Work for free"], 1, "Free work devalues your craft and sets bad precedents."),
      q("fr-deadline", "project-management", "You are juggling five clients and one deadline is at risk. What do you do?", ["Work 24/7", "Communicate early, negotiate the deadline or arrange support", "Drop the client", "Blame them"], 1, "Early communication preserves trust; surprises destroy it."),
    ],
    [
      p("Portfolio rebuild", "Beginner", ["self-promotion", "specialist-skill"], "Rebuild your portfolio with case studies, process docs and testimonials. Practises self-promotion; needs past work. Outcome: a portfolio that wins clients."),
      p("Rate card creation", "Beginner", ["pricing", "client-management"], "Create a rate card and proposal template. Practises pricing; needs your services. Outcome: professional commercial documents."),
      p("Client onboarding system", "Intermediate", ["client-management", "project-management"], "Design onboarding: contracts, briefs, communication cadence, expectations. Practises systems; needs clients. Outcome: smooth client experience."),
      p("Case study writing", "Intermediate", ["self-promotion", "specialist-skill"], "Write three case studies showing problem, process and results. Practises storytelling; needs past projects. Outcome: compelling proof of work."),
      p("Retainer package", "Expert", ["pricing", "client-management", "project-management"], "Design and sell a retainer package giving clients ongoing access. Practises recurring revenue; needs a client base. Outcome: predictable income."),
      p("Referral programme", "Expert", ["self-promotion", "client-management"], "Build a referral programme turning past clients into a lead source. Practises growth; needs happy clients. Outcome: inbound referrals."),
    ],
  ),

  "small-business": prof(
    [
      s("business-ownership", "Business ownership", 3, ["business", "ownership", "operations", "finance", "strategy"], [], "Owning a business means owning every function."),
      s("retail-ops", "Retail operations", 3, ["retail", "inventory", "merchandising", "customers", "store"], [], "Retail success is operational detail."),
      s("sales-local", "Local sales", 2, ["sales", "customers", "marketing", "service", "negotiation"], [], "Local businesses live on repeat customers."),
      s("finance-small", "Small business finance", 2, ["finance", "accounting", "cash flow", "pricing", "tax"], [], "Cash flow kills more small businesses than competition."),
      s("hiring-ops", "Hiring and team", 1, ["hiring", "team", "training", "scheduling", "management"], [], "Small teams must be versatile and motivated."),
      s("compliance-small", "Compliance", 1, ["compliance", "licences", "tax", "labour", "regulations"], [], "Local businesses face licences and regulations."),
    ],
    [
      q("sb-cashflow", "finance-small", "Revenue is growing but cash is tight. What is the likely cause?", ["Great problem", "Working capital tied in inventory while expenses are immediate", "Too much profit", "Bad luck"], 1, "Growth consumes cash; timing mismatches cause crises."),
      q("sb-customer", "sales-local", "A regular customer stops visiting. What do you do?", ["Ignore it", "Reach out personally, understand what changed, and win them back", "Lower all prices", "Blame them"], 1, "Local businesses thrive on relationships; churn is fixable."),
      q("sb-pricing", "finance-small", "A competitor undercuts your prices significantly. What is the smart response?", ["Match instantly", "Differentiate on service or adjust selectively; avoid destructive price war", "Go bankrupt", "Ignore everything"], 1, "Price wars destroy margins; differentiation protects them."),
    ],
    [
      p("Business plan", "Beginner", ["business-ownership", "finance-small"], "Write a business plan: concept, market, operations, finances. Practises planning; needs an idea. Outcome: an executable plan."),
      p("Customer database", "Beginner", ["sales-local", "business-ownership"], "Build a customer database and loyalty programme. Practises CRM; needs customers. Outcome: a system that brings customers back."),
      p("Inventory system", "Intermediate", ["retail-ops", "finance-small"], "Implement inventory tracking with reorder points and stock counts. Practises operations; needs stock. Outcome: accurate inventory."),
      p("Local marketing campaign", "Intermediate", ["sales-local", "compliance-small"], "Run a local marketing campaign with budget. Practises marketing; needs a business. Outcome: measurable footfall or sales."),
      p("Second location analysis", "Expert", ["business-ownership", "retail-ops", "finance-small"], "Analyse feasibility of expansion: market, costs, operations. Practises expansion; needs data. Outcome: a go/no-go recommendation."),
      p("Franchise model", "Expert", ["business-ownership", "finance-small", "sales-local"], "Design a scalable model: franchise or multi-location with systems. Practises scaling; needs a working business. Outcome: a replicable model."),
    ],
  ),

  "creator-economy": prof(
    [
      s("content-platforms", "Platform content", 3, ["content", "video", "writing", "social", "platforms", "editing"], [], "Creator economy runs on consistent, platform-native content."),
      s("audience-building", "Audience building", 3, ["audience", "community", "engagement", "growth", "loyalty"], [], "Audience is the asset; everything else monetises it."),
      s("monetisation-cr", "Monetisation", 2, ["monetisation", "sponsorships", "products", "subscriptions", "affiliates"], [], "Multiple revenue streams protect against platform changes."),
      s("analytics-cr", "Analytics", 2, ["analytics", "metrics", "retention", "ctr", "revenue"], [], "Creator decisions need data, not guesses."),
      s("brand-cr", "Personal brand", 2, ["brand", "positioning", "voice", "story", "identity"], [], "Creators are brands; consistency builds recognition."),
      s("business-cr", "Business operations", 1, ["business", "contracts", "taxes", "team", "systems"], [], "Creators run small businesses whether they plan to or not."),
    ],
    [
      q("ce-platform", "content-platforms", "One platform changes its algorithm and your reach collapses. What protects you?", ["Nothing", "Diversified platforms and owned channels like email or community", "Post more of the same", "Blame the platform"], 1, "Platform risk is real; owned audiences are the hedge."),
      q("ce-monetise", "monetisation-cr", "A sponsor offers money for a product you do not believe in. What do you do?", ["Take it", "Decline or counter-offer; audience trust is worth more than one deal", "Take it secretly", "Criticise it after"], 1, "Trust is the creator's only durable asset."),
      q("ce-retention", "analytics-cr", "Views are high but returning viewers are few. What does this indicate?", ["Success", "Reach without loyalty: content attracts but does not retain", "Too much content", "Bad lighting"], 1, "Retention separates audiences from traffic."),
    ],
    [
      p("Content strategy", "Beginner", ["content-platforms", "brand-cr"], "Create a content strategy: niche, pillars, formats, cadence. Practises strategy; needs a niche. Outcome: a 90-day content plan."),
      p("Analytics dashboard", "Beginner", ["analytics-cr", "content-platforms"], "Set up tracking for views, engagement, retention and revenue. Practises analytics; needs content data. Outcome: a weekly dashboard."),
      p("Email list launch", "Intermediate", ["audience-building", "monetisation-cr"], "Launch an email list or community as an owned channel. Practises audience ownership; needs an audience. Outcome: a direct channel."),
      p("Digital product", "Intermediate", ["monetisation-cr", "content-platforms"], "Create and sell a digital product for your audience. Practises monetisation; needs expertise. Outcome: first product revenue."),
      p("Sponsorship media kit", "Expert", ["monetisation-cr", "analytics-cr", "brand-cr"], "Create a media kit and pitch sponsors with audience data. Practises commercial work; needs an audience. Outcome: brand deals."),
      p("Creator business plan", "Expert", ["business-cr", "monetisation-cr", "audience-building"], "Write a business plan for creator work: revenue, costs, growth. Practises business; needs traction. Outcome: a sustainable creator business."),
    ],
  ),
};
