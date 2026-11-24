import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "brand-content": prof(
    [
      s("content-strategy", "Content strategy", 3, ["content strategy", "editorial", "content planning", "calendar"], [], "Consistent, valuable content beats random posting every time."),
      s("copywriting", "Copywriting and messaging", 3, ["copywriting", "messaging", "headlines", "brand voice", "taglines"], [], "Words do the selling; weak copy wastes every other effort."),
      s("social-media", "Social media management", 2, ["social media", "instagram", "linkedin", "community", "engagement"], [], "Social channels are where brands converse, not just broadcast."),
      s("brand-identity", "Brand identity and positioning", 2, ["branding", "positioning", "identity", "logo", "guidelines"], [], "Every asset must reinforce one clear brand position."),
      s("analytics-content", "Content analytics", 2, ["analytics", "metrics", "engagement", "performance"], ["khan-stats"], "Content decisions improve when guided by measured performance."),
      s("seo-content", "SEO content", 1, ["seo", "keywords", "search intent", "organic"], [], "Search intent alignment makes content findable and useful."),
    ],
    [
      q("bc-voice", "copywriting", "A brand's tone is 'playful' but a crisis post sounds flippant. What is wrong?", ["Nothing", "Tone must adapt to context; crises need gravity even for playful brands", "Playful brands cannot have crises", "Delete all content"], 1, "Brand voice flexes by situation; consistency of values matters more than fixed tone."),
      q("bc-calendar", "content-strategy", "A team posts whenever inspiration strikes and results are erratic. What fixes it?", ["Post more randomly", "A planned calendar tied to audience needs, launches and measurement", "Only post on Fridays", "Stop posting"], 1, "Strategy means planned variety matched to goals, not sporadic output."),
      q("bc-metric", "analytics-content", "Vanity metrics (likes) rise but site conversions fall. What should you report?", ["Likes only", "Funnel metrics: traffic quality, engagement depth and conversions", "Follower count", "Nothing; wait"], 1, "Business-relevant metrics connect content to outcomes, not applause."),
    ],
    [
      p("Brand voice guide", "Beginner", ["copywriting", "brand-identity"], "Write a one-page brand voice guide: personality, do/don't examples and sample rewrites. Practises messaging craft; needs a brand. Outcome: guidelines a team could apply."),
      p("Content calendar", "Beginner", ["content-strategy", "social-media"], "Plan a four-week content calendar for a real or fictional brand across two channels. Practises planning; needs audience insight. Outcome: a calendar with themes and formats."),
      p("Campaign copy set", "Intermediate", ["copywriting", "brand-identity", "seo-content"], "Write a full campaign: headline options, body copy, CTAs and channel variants for one launch. Practises conversion copy; needs a product brief. Outcome: ready-to-publish copy."),
      p("Content performance review", "Intermediate", ["analytics-content", "content-strategy"], "Analyse a month of content performance and recommend what to make more/less of. Practises data-driven strategy; needs analytics access. Outcome: a review with actionable changes."),
      p("Brand campaign concept", "Expert", ["brand-identity", "copywriting", "content-strategy"], "Develop an integrated campaign concept: idea, channel plan, key messages and measurement. Practises campaign thinking; needs a real brief. Outcome: a concept deck."),
      p("Editorial operation", "Expert", ["content-strategy", "analytics-content", "copywriting"], "Design an editorial operation for a publication or brand: workflows, standards, SEO and quarterly planning. Practises content operations; needs organisational context. Outcome: a running content engine."),
    ],
  ),

  "marketing-research": prof(
    [
      s("research-design", "Research design", 3, ["research methods", "surveys", "interviews", "focus groups"], ["nngroup"], "Good marketing decisions start with questions, not assumptions."),
      s("consumer-insights", "Consumer insights", 3, ["consumer insights", "personas", "segmentation", "journeys"], [], "Understanding why people buy is the marketer's core advantage."),
      s("data-analysis-mkt", "Data analysis", 2, ["analytics", "statistics", "excel", "survey tools"], ["excel-help", "khan-stats"], "Insights must be supported by evidence, not vibes."),
      s("strategy", "Marketing strategy", 2, ["strategy", "positioning", "messaging", "gtm"], [], "Research feeds strategy; scattered findings help no one."),
      s("communication", "Presentation and storytelling", 2, ["presentation", "storytelling", "reporting", "stakeholders"], [], "Insights die in decks nobody reads; storytelling brings them alive."),
      s("ethics-research", "Research ethics", 1, ["ethics", "privacy", "consent", "bias"], [], "Respecting participants protects both them and the research's validity."),
    ],
    [
      q("mr-sample", "research-design", "You survey only your existing customers about a new market. What is the bias?", ["None", "Sampling bias: existing customers are not representative of the new market", "Too much data", "Surveys are always wrong"], 1, "Who you ask determines what you can conclude; samples must match the question."),
      q("mr-insight", "consumer-insights", "Interviewees say they want 'quality' but buy the cheapest option. What does this reveal?", ["They lied", "Stated preference ≠ revealed behaviour; dig into context and trade-offs", "Quality doesn't matter", "Stop researching"], 1, "People often cannot articulate drivers; behaviour and context reveal truth."),
      q("mr-story", "communication", "A deck full of charts gets glazed eyes in the meeting. What is the fix?", ["More charts", "Lead with the 'so what' story: implication first, evidence in support", "Bigger fonts", "Skip the meeting"], 1, "Decision-makers need implications first, evidence second."),
    ],
    [
      p("Customer interview series", "Beginner", ["research-design", "consumer-insights"], "Conduct five customer interviews and synthesize themes into personas. Practises qualitative research; needs participants. Outcome: evidence-based personas."),
      p("Survey design", "Beginner", ["research-design", "data-analysis-mkt"], "Design, launch and analyse a survey on a real question with clean question wording. Practises survey craft; needs a tool and audience. Outcome: a findings report."),
      p("Competitive teardown", "Intermediate", ["consumer-insights", "strategy", "research-design"], "Analyse three competitors' positioning, messaging and customer reviews; present gaps. Practises market analysis; needs public sources. Outcome: a positioning map."),
      p("Journey mapping", "Intermediate", ["consumer-insights", "communication"], "Map a customer's end-to-end journey with pain points and moments of truth. Practises journey research; needs interviews or data. Outcome: a journey map teams use."),
      p("Pricing research", "Expert", ["research-design", "data-analysis-mkt", "strategy"], "Run willingness-to-pay research (conjoint or Van Westendorp style) and recommend pricing. Practises pricing research; needs a real product. Outcome: a pricing recommendation with evidence."),
      p("Annual insight programme", "Expert", ["research-design", "strategy", "communication", "consumer-insights"], "Design a quarterly insight programme: studies, cadence, distribution and decision hooks. Practises research operations; needs organisational scope. Outcome: an insight engine the business runs."),
    ],
  ),
};
