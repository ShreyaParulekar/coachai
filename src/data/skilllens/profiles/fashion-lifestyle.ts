import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "fashion-design": prof(
    [
      s("design-fundamentals", "Fashion design fundamentals", 3, ["fashion design", "draping", "pattern making", "garment construction", "fashion illustration"], [], "Garments must be designed to be made; construction knowledge separates designers from illustrators."),
      s("textiles-knowledge", "Textiles and materials", 3, ["textiles", "fabrics", "drape", "care labels", "sustainable materials"], [], "Fabric behaviour decides what a design can actually become."),
      s("trend-research", "Trend and market research", 2, ["trends", "market research", "consumer insight", "runway", "forecasting"], [], "Collections succeed when research meets taste; trends without context are noise."),
      s("tech-pack", "Technical packs and specs", 2, ["tech pack", "spec sheets", "measurement specs", "bom", "production"], [], "Factories build from specs, not mood boards; precision here prevents costly errors."),
      s("visual-presentation", "Visual presentation and portfolio", 2, ["portfolio", "lookbook", "sketching", "presentation", "branding"], ["figma-help"], "Design work is judged visually; presentation is part of the craft."),
      s("sustainability-fashion", "Sustainable fashion practice", 1, ["sustainable fashion", "upcycling", "ethical sourcing", "slow fashion", "circular"], [], "The industry is being asked to account for its footprint; knowledge is becoming a requirement."),
    ],
    [
      q("fd-fit", "design-fundamentals", "A sample garment fits the mannequin perfectly but pulls across the back on a real body. What is the likely cause?", ["The mannequin is broken", "Dart placement and ease were drafted for a different body shape — fit must be tested on bodies, not just forms", "The fabric is too cheap", "Sewing machine tension"], 1, "Fit is a body problem; mannequins idealise proportions that real bodies do not have."),
      q("fd-sample", "tech-pack", "A factory returns a sample where the print colour is wrong. What should your tech pack have prevented?", ["Nothing; colour varies", "A Pantone/reference standard, strike-off approval and explicit print placement notes", "A bigger budget", "A second sample"], 1, "Unambiguous specs and approved references are how colour errors are prevented."),
      q("fd-trend", "trend-research", "A trend report shows 'quiet luxury' rising. What is the right design response?", ["Copy the runway looks exactly", "Translate the underlying desire (restraint, quality cues) into your own customer context", "Ignore trends entirely", "Add logos to everything"], 1, "Trends are signals about desire, not templates to copy."),
    ],
    [
      p("Design sketch to spec", "Beginner", ["design-fundamentals", "visual-presentation"], "Sketch a garment, choose a real fabric and write a basic spec sheet (measurements, fabric, trims). Practises design-to-spec translation; needs paper and a fabric sample. Outcome: a spec a factory could quote."),
      p("Wardrobe audit", "Beginner", ["textiles-knowledge", "trend-research"], "Audit five garments in your wardrobe: fibre content, construction quality and cost-per-wear. Practises materials literacy; needs the garments. Outcome: a short report on quality vs price."),
      p("Mini capsule collection", "Intermediate", ["design-fundamentals", "textiles-knowledge", "visual-presentation"], "Design a 5-piece capsule around one theme with colour, fabric and silhouette rationale. Practises collection thinking; needs sketchbook. Outcome: a cohesive mini-collection."),
      p("Tech pack exercise", "Intermediate", ["tech-pack", "design-fundamentals"], "Write a complete tech pack for one garment: POMs, grade rules, construction callouts and trim list. Practises production documentation; needs a garment you can measure. Outcome: a factory-ready document."),
      p("Upcycled collection piece", "Expert", ["sustainability-fashion", "design-fundamentals", "textiles-knowledge"], "Transform discarded garments into a new design and document the process and material savings. Practises circular design; needs source garments. Outcome: a finished piece with a sustainability story."),
      p("Runway or lookbook presentation", "Expert", ["visual-presentation", "trend-research", "design-fundamentals"], "Produce a styled lookbook or short runway film for your capsule with narrative and credits. Practises fashion presentation; needs camera or photographer. Outcome: a portfolio-grade presentation."),
    ],
  ),

  "beauty-personal-care": prof(
    [
      s("beauty-techniques", "Beauty techniques and treatments", 3, ["facials", "hair cutting", "makeup", "manicure", "skin treatments", "techniques"], [], "Hands-on technique is the product; certifications alone do not make a therapist."),
      s("skin-hair-science", "Skin and hair science", 3, ["skin", "hair", "dermatology basics", "ingredients", "contraindications"], [], "Treatments act on biology; understanding skin and hair prevents harm and improves results."),
      s("sanitation-safety", "Sanitation and safety", 3, ["sanitation", "sterilisation", "hygiene", "infection control", "patch testing"], [], "Beauty services are close-contact; hygiene failures create real health risks and legal exposure."),
      s("client-consultation", "Client consultation", 2, ["consultation", "client needs", "patch test", "advice", "aftercare"], [], "Good outcomes start with understanding the client, not just performing the service."),
      s("trend-awareness", "Trend and product awareness", 2, ["trends", "products", "tools", "techniques updates", "social media"], [], "Beauty trends move fast; currency with tools and products keeps services relevant."),
      s("business-basics", "Pricing and client management", 1, ["pricing", "booking", "retail", "client records", "portfolio"], ["excel-help"], "Freelance and salon work is a business; pricing and retention decide income."),
    ],
    [
      q("bp-contraindication", "skin-hair-science", "A client requests a strong chemical peel but mentions they used retinol last night. What do you do?", ["Proceed; peels are standard", "Check contraindications, delay or adjust the treatment, and explain why", "Use a stronger peel for faster results", "Refuse all future treatments"], 1, "Actives stack; combining retinol with peels without checking is how skin damage happens."),
      q("bp-sanitation", "sanitation-safety", "Your implements are clean but the headrest cover is visibly stained. What is the correct action?", ["Proceed; it is fabric", "Replace or sanitise all contact surfaces before the client lies down", "Ask the client not to notice", "Spray perfume over it"], 1, "Every surface touching a client is part of sanitation; fabric is not exempt."),
      q("bp-consult", "client-consultation", "A bride-to-be asks for a 'natural but glowing' makeup look 20 minutes before the ceremony. What is right?", ["Do a full dramatic look", "Run a fast consultation: skin check, allergy check, trial-tested products and a realistic timeline", "Refuse to do makeup", "Copy the last bride's look"], 1, "Consultation under time pressure is exactly when allergies and mismatched expectations cause disasters."),
    ],
    [
      p("Skin analysis session", "Beginner", ["skin-hair-science", "client-consultation"], "Learn a basic skin analysis (type, concerns, dehydration signs) and write a client record card. Practises assessment; needs a mirror and chart. Outcome: a documented skin analysis."),
      p("Sanitation checklist", "Beginner", ["sanitation-safety", "beauty-techniques"], "Write and audit a sanitation checklist for your workspace: tools, surfaces, product handling and single-use items. Practises infection control; needs your kit. Outcome: a checklist you actually follow."),
      p("Treatment write-up", "Intermediate", ["beauty-techniques", "client-consultation", "skin-hair-science"], "Document a full service: consultation notes, products used, technique steps and aftercare advice. Practises professional documentation; needs a willing model. Outcome: a reusable treatment record."),
      p("Patch test protocol", "Intermediate", ["sanitation-safety", "skin-hair-science", "client-consultation"], "Create a patch-testing protocol covering which products require it, timing and documentation. Practises safety compliance; needs product lists. Outcome: an adoptable protocol."),
      p("Before/after portfolio case", "Expert", ["beauty-techniques", "client-consultation", "business-basics"], "Take one client through a structured treatment plan (3+ sessions) with consented before/after documentation. Practises treatment planning; needs a committed client. Outcome: a portfolio case study."),
      p("Small business plan", "Expert", ["business-basics", "trend-awareness", "beauty-techniques"], "Write a one-page business plan for a solo beauty practice: services, pricing, bookings and marketing. Practises business fundamentals; needs local market research. Outcome: a launchable plan."),
    ],
  ),

  "lifestyle-branding": prof(
    [
      s("personal-branding", "Personal branding and positioning", 3, ["personal brand", "positioning", "niche", "brand story", "authenticity"], [], "Influencers and stylists sell a coherent identity; scattered content does not compound."),
      s("content-creation", "Content creation", 3, ["content", "photography", "video", "editing", "storytelling"], [], "Content is the product; quality and consistency decide reach and trust."),
      s("audience-engagement", "Audience understanding and engagement", 2, ["audience", "analytics", "engagement", "community", "insights"], [], "Growth comes from understanding who follows and why they stay."),
      s("styling-aesthetics", "Styling and aesthetics", 2, ["styling", "aesthetics", "colour theory", "interiors", "image"], ["laws-of-ux"], "Visual taste is the differentiator; it must be deliberate, not accidental."),
      s("collaboration-commercial", "Collaboration and commercial work", 2, ["brand deals", "collabs", "sponsorships", "contracts", "media kit"], [], "Sustainable creator income comes from structured partnerships, not one-off posts."),
      s("consistency-discipline", "Consistency and discipline", 1, ["consistency", "scheduling", "productivity", "burnout", "habit"], [], "Personal brands are built in years of unglamorous repetition."),
    ],
    [
      q("lb-authenticity", "personal-branding", "A brand offers payment to promote a product you have never used and do not believe in. What is the right call?", ["Take it; money is money", "Decline or negotiate honest review rights — audience trust is the asset you are selling", "Post it secretly", "Criticise it publicly for clout"], 1, "Credibility is the entire business model; one bad promo can end it."),
      q("lb-content", "content-creation", "Your engagement has plateaued despite posting daily. What should you analyse first?", ["Post more", "Analytics: which formats, hooks and topics your audience actually responds to, then double down", "Buy followers", "Change your name"], 1, "Plateaus are answered with data, not volume."),
      q("lb-collab", "collaboration-commercial", "A brand's contract gives them perpetual rights to your content and demands exclusivity for a year. What do you do?", ["Sign; exposure matters", "Negotiate usage rights, term and category exclusivity before signing — contracts are part of the craft", "Post anyway", "Threaten to expose them"], 1, "Creator contracts need the same care as any freelance agreement."),
    ],
    [
      p("Brand audit", "Beginner", ["personal-branding", "audience-engagement"], "Audit a creator you admire (or your own draft brand): niche, voice, content pillars and audience signals. Practises positioning analysis; needs a profile. Outcome: a one-page brand audit."),
      p("Content pillar plan", "Beginner", ["content-creation", "personal-branding"], "Define three content pillars for your niche with example post ideas for each. Practises content strategy; needs your niche. Outcome: a 12-post plan."),
      p("30-day consistency challenge", "Intermediate", ["consistency-discipline", "content-creation", "audience-engagement"], "Post on a fixed schedule for 30 days and track which posts performed. Practises consistency with measurement; needs a platform account. Outcome: a performance log and pattern notes."),
      p("Media kit draft", "Intermediate", ["collaboration-commercial", "personal-branding", "audience-engagement"], "Create a media kit: bio, niche, audience demographics, content samples and rate card. Practises commercial packaging; needs your stats. Outcome: a kit you can send to brands."),
      p("Collaboration campaign", "Expert", ["collaboration-commercial", "content-creation", "personal-branding"], "Pitch and execute one paid or barter collaboration end to end: proposal, content, disclosure and results report. Practises commercial work; needs a brand contact. Outcome: a documented campaign."),
      p("Signature style guide", "Expert", ["styling-aesthetics", "content-creation", "personal-branding"], "Write a personal style or aesthetic guide: palette, motifs, photography style and voice dos/don'ts. Practises brand systems; needs your best work. Outcome: a guide that keeps content coherent."),
    ],
  ),
};
