import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "hospitality-operations": prof(
    [
      s("service-standards", "Service standards and guest experience", 3, ["guest service", "service quality", "guest experience", "hospitality standards"], [], "Hospitality is a service business; consistent guest experience is the product."),
      s("operations-management", "Operations and housekeeping management", 3, ["operations", "housekeeping", "front office", "room management", "hotel operations"], [], "Hotels run on tight operational rhythms: rooms, staff, vendors and guests must align."),
      s("food-beverage", "Food and beverage service", 2, ["f&b", "restaurant service", "food safety", "beverage service"], [], "F&B revenue and safety depend on correct service and hygiene practice."),
      s("revenue-management", "Revenue and inventory management", 2, ["revenue management", "pricing", "occupancy", "inventory", "yield"], ["excel-help"], "Margins come from pricing, occupancy and cost control, not just occupancy alone."),
      s("team-leadership", "Team leadership and scheduling", 2, ["team leadership", "staff scheduling", "training", "labour management"], [], "Service quality is delivered by people; rostering and coaching decide the outcome."),
      s("problem-resolution", "Guest problem resolution", 1, ["complaints", "problem solving", "de-escalation", "service recovery"], [], "How a complaint is handled defines the review, not the complaint itself."),
    ],
    [
      q("ho-overbooking", "revenue-management", "A hotel is overbooked for tonight and a guest arrives with a confirmed reservation. What is the correct action?", ["Turn them away at the door", "Arrange a comparable room or upgrade plus compensation per policy", "Charge a higher rate on the spot", "Ignore the reservation record"], 1, "Overbooking is managed through relocation and recovery, never through denying a confirmed guest."),
      q("ho-complaint", "problem-resolution", "A guest complains loudly in the lobby about a room not being cleaned. What should a manager do first?", ["Argue that housekeeping is busy", "Acknowledge, apologise, fix it now and follow up", "Ask them to email the head office", "Offer a discount voucher silently"], 1, "Immediate acknowledgement and a real fix recover service better than any later compensation."),
      q("ho-safety", "food-beverage", "A cook finds chicken left at room temperature for three hours. What is the safe action?", ["Cook it quickly at high heat", "Discard it — temperature abuse creates food-safety risk", "Refrigerate and use tomorrow", "Taste a small piece"], 1, "The temperature danger zone is a hard rule; 'probably fine' is how outbreaks start."),
    ],
    [
      p("Guest journey map", "Beginner", ["service-standards", "problem-resolution"], "Map a guest's stay from booking to checkout and note three friction points. Practises service thinking; needs a notebook. Outcome: a journey map with quick wins."),
      p("Shift handover checklist", "Beginner", ["operations-management", "team-leadership"], "Write a front-desk or housekeeping handover checklist covering rooms, keys, complaints and VIPs. Practises operational communication; needs a real property or simulation. Outcome: a checklist a team could adopt."),
      p("Menu costing sheet", "Intermediate", ["food-beverage", "revenue-management"], "Cost five menu items (ingredients, labour, waste) and compute food-cost percentage. Practises F&B costing; needs recipe data. Outcome: a costed menu with margin flags."),
      p("Staff rota and budget", "Intermediate", ["team-leadership", "revenue-management"], "Build a weekly staff rota for a small outlet balancing labour cost against expected demand. Practises workforce planning; needs occupancy or sales data. Outcome: a rota with cost per cover."),
      p("Service recovery plan", "Expert", ["service-standards", "problem-resolution", "team-leadership"], "Design a service-recovery protocol for a hotel: complaint categories, authority levels, compensation bands and follow-up. Practises service design; needs management input. Outcome: an adoptable recovery playbook."),
      p("Quarterly operations review", "Expert", ["operations-management", "revenue-management", "team-leadership"], "Analyse one quarter of operations data: occupancy, F&B, labour cost and guest scores, then recommend three changes. Practises commercial operations; needs property data. Outcome: a review deck with actionable findings."),
    ],
  ),

  "tourism-travel": prof(
    [
      s("destination-knowledge", "Destination and product knowledge", 3, ["destinations", "tourism", "travel products", "itineraries"], [], "Travel is sold on accurate, current knowledge of places, seasons and logistics."),
      s("itinerary-design", "Itinerary design", 3, ["itinerary", "tour planning", "scheduling", "logistics planning"], [], "A good itinerary balances experience, time, cost and what can actually go wrong."),
      s("customer-service-travel", "Customer service and booking management", 2, ["customer service", "bookings", "reservations", "crm", "sales"], [], "Travel problems surface at odd hours; calm, accurate service protects the booking and the review."),
      s("pricing-packaging", "Pricing and packaging", 2, ["pricing", "packages", "markup", "bundling", "commission"], ["excel-help"], "Margins live in packaging: what is included, what is marked up and what is excluded."),
      s("sustainability-travel", "Responsible and sustainable tourism", 1, ["sustainable tourism", "responsible travel", "community impact", "eco tourism"], [], "Travellers increasingly ask how a trip affects places and people; honest answers sell."),
      s("digital-travel", "Digital travel tools", 1, ["gds", "booking systems", "apps", "online travel", "social media"], [], "Most bookings and inspiration now happen online; fluency with the tools is baseline."),
    ],
    [
      q("tt-cancellation", "customer-service-travel", "A traveller cancels a non-refundable tour two days before departure and demands a full refund. What do you do?", ["Refund in full to avoid a bad review", "Explain the policy clearly, offer the documented alternatives (credit/reschedule) and escalate if needed", "Ignore them", "Blame the airline"], 1, "Policies exist but so does goodwill; clear explanation plus real alternatives is the professional answer."),
      q("tt-closure", "destination-knowledge", "A museum on your itinerary is closed for renovation during the travel dates. What is the correct fix?", ["Send them anyway", "Verify current status, substitute a comparable experience and update all confirmations", "Remove it silently", "Tell them to check themselves"], 1, "Itinerary accuracy is the core product; verify before you sell."),
      q("tt-margin", "pricing-packaging", "A package sells well but reports show thin margins. What should you review first?", ["The logo", "Costing: transport, hotels, guide fees, commissions and contingency per pax", "The colour of the brochure", "How many Instagram posts ran"], 1, "Package profitability is a costing exercise; emotion does not pay suppliers."),
    ],
    [
      p("Destination briefing pack", "Beginner", ["destination-knowledge", "itinerary-design"], "Research one destination and write a one-page briefing: best season, top experiences, practical tips and common pitfalls. Practises destination knowledge; needs web research. Outcome: a briefing a client could use."),
      p("Sample 3-day itinerary", "Beginner", ["itinerary-design", "pricing-packaging"], "Build a realistic 3-day itinerary for a budget traveller including transport, stays and activities with rough costs. Practises itinerary design; needs destination research. Outcome: a day-by-day plan."),
      p("Package costing exercise", "Intermediate", ["pricing-packaging", "destination-knowledge"], "Cost a 5-day package end to end: transport, accommodation, meals, activities, guide and margin. Practises commercial travel maths; needs supplier rates. Outcome: a priced package with margin shown."),
      p("Customer scenario role-play", "Intermediate", ["customer-service-travel", "itinerary-design"], "Handle three difficult traveller scenarios (missed connection, closed attraction, special diet) and document the resolution for each. Practises service recovery; needs scenario cards. Outcome: a response playbook."),
      p("Niche product design", "Expert", ["itinerary-design", "destination-knowledge", "pricing-packaging", "sustainability-travel"], "Design a differentiated travel product (e.g., slow travel, women-led tours, accessible travel) with positioning, costing and a launch checklist. Practises product development; needs market input. Outcome: a viable product proposal."),
      p("Trade show or B2B pitch", "Expert", ["pricing-packaging", "customer-service-travel", "digital-travel"], "Prepare and deliver a 10-minute pitch of your destination or package to a trade audience. Practises B2B selling; needs a real event or mock panel. Outcome: a pitch that generates buyer interest."),
    ],
  ),

  aviation: prof(
    [
      s("aeronautical-knowledge", "Aeronautical knowledge and regulations", 3, ["aviation", "faa", "dgca", "air regulations", "airworthiness"], [], "Aviation is unforgiving; correct knowledge of rules and aircraft systems is the foundation."),
      s("safety-management", "Safety management and CRM", 3, ["safety", "crm", "crew resource management", "sms", "risk management"], [], "Most aviation accidents are human-factor failures; safety systems and communication prevent them."),
      s("flight-operations", "Flight operations", 2, ["flight planning", "navigation", "meteorology", "operations", "dispatch"], [], "Flights are planned and flown through precise operational procedures."),
      s("customer-service-aviation", "Passenger service and handling", 2, ["passenger service", "ground handling", "check-in", "customer care"], [], "Airports run on procedures; passengers experience the system through its weakest touchpoint."),
      s("technical-aptitude", "Technical aptitude and troubleshooting", 2, ["technical", "troubleshooting", "systems", "diagnostics", "instruments"], [], "Aircraft and ground systems fail in predictable ways; diagnosis beats guesswork."),
      s("communication-ops", "Radio and operational communication", 1, ["radiotelephony", "phraseology", "coordination", "handover"], [], "Standard phraseology exists because misheard words have consequences."),
    ],
    [
      q("av-weather", "flight-operations", "Thunderstorms are forecast along your route. What is the correct decision?", ["Fly through; storms are common", "Reroute or delay per operational limits — never press on into convective weather", "Climb above all weather regardless", "Ignore the forecast"], 1, "Convective weather is a hard limit; diversion is a normal operational decision, not a failure."),
      q("av-communication", "communication-ops", "ATC issues an instruction you did not fully understand. What do you do?", ["Guess and comply", "Read back what you understood and ask for clarification using standard phraseology", "Ignore it", "Ask a passenger"], 1, "Read-back/hear-back and clarification are the core defence against misunderstanding."),
      q("av-safety", "safety-management", "A ground handler reports a damaged cargo door seal before departure. What is correct?", ["Dispatch anyway; it is minor", "Report through the safety/maintenance channel and follow the documented release process", "Hide it from the crew", "Tape it shut"], 1, "Every defect goes through the formal reporting chain; informal fixes are how incidents become accidents."),
    ],
    [
      p("Meteorology briefing", "Beginner", ["flight-operations", "aeronautical-knowledge"], "Read a METAR/TAF and write a one-page weather briefing for a short flight. Practises aviation weather; needs aviation weather sources. Outcome: a briefing a pilot could act on."),
      p("Radio phraseology drill", "Beginner", ["communication-ops", "customer-service-aviation"], "Record and self-assess standard phraseology for taxi, take-off, cruise and arrival. Practises operational communication; needs a microphone and phraseology guide. Outcome: a scored practice recording."),
      p("Weight & balance calculation", "Intermediate", ["aeronautical-knowledge", "flight-operations"], "Compute load and balance for a sample flight using the aircraft tables. Practises performance maths; needs the aircraft manual data. Outcome: a signed load sheet."),
      p("Safety audit walk-through", "Intermediate", ["safety-management", "technical-aptitude"], "Walk a simulated ramp or cabin and identify five safety hazards with corrective actions. Practises hazard recognition; needs a checklist. Outcome: an audit report with priorities."),
      p("Incident investigation paper", "Expert", ["safety-management", "communication-ops", "aeronautical-knowledge"], "Investigate a published aviation incident: timeline, contributing factors and lessons for your role. Practises safety analysis; needs the report. Outcome: a lessons-learned paper."),
      p("CRM scenario facilitation", "Expert", ["safety-management", "communication-ops"], "Design and facilitate a crew resource management exercise for a team using realistic scenarios. Practises safety leadership; needs participants. Outcome: a facilitated session with action points."),
    ],
  ),
};
