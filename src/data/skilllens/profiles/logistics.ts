import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "supply-chain": prof(
    [
      s("supply-chain-planning", "Supply chain planning", 3, ["supply chain", "planning", "s&op", "demand planning", "inventory"], [], "Supply chains are planned flows; stockouts and overstock are both expensive failures."),
      s("procurement", "Procurement and sourcing", 3, ["procurement", "sourcing", "vendors", "negotiation", "contracts"], [], "Spend control and supplier reliability are decided at the purchase order."),
      s("inventory-management", "Inventory and warehouse management", 2, ["inventory", "stock", "warehouse", "turnover", "abc analysis"], [], "Inventory is cash sitting still; turnover and accuracy decide working capital."),
      s("logistics-operations", "Logistics and transportation", 2, ["logistics", "transport", "freight", "distribution", "last mile"], [], "The physical movement of goods is where plans meet reality."),
      s("data-analysis-scm", "Data analysis and ERP", 2, ["erp", "sap", "data analysis", "dashboards", "reporting"], ["excel-help", "power-bi"], "Modern supply chains run on data; ERP literacy is table stakes."),
      s("risk-resilience", "Risk and resilience", 1, ["risk", "disruption", "business continuity", "supplier risk", "contingency"], [], "Supply chains fail at the weakest link; resilience planning limits the blast radius."),
    ],
    [
      q("sc-stockout", "inventory-management", "A key component is about to stock out but the supplier quotes 6 weeks lead time. What is the correct action?", ["Wait for it to stock out", "Expedite with the supplier, check safety stock rules and escalate the demand spike to planning", "Stop production silently", "Order double next quarter only"], 1, "Stockouts are managed through supplier escalation and safety-stock review, not passive waiting."),
      q("sc-supplier", "procurement", "A sole-source supplier raises prices 40%. What is your best move?", ["Accept it; there is no choice", "Negotiate, qualify alternates and build a dual-source strategy for critical items", "Threaten legal action blindly", "Switch to the cheapest untested vendor"], 1, "Sole-source risk is a strategic problem; alternates and negotiation are the answer."),
      q("sc-forecast", "supply-chain-planning", "Sales forecast accuracy has been ±30% for two quarters. What should planning do?", ["Keep the same process", "Review forecast inputs: promo calendar, pipeline data and sales feedback loops", "Ignore forecasts; order what you feel", "Double all orders"], 1, "Bad forecasts are fixed at the input level, not by ordering more or less blindly."),
    ],
    [
      p("ABC inventory analysis", "Beginner", ["inventory-management", "data-analysis-scm"], "Classify 50 SKUs by annual value into A/B/C and propose stocking rules for each. Practises inventory control; needs SKU data. Outcome: an ABC classification with policy."),
      p("Supplier scorecard", "Beginner", ["procurement", "logistics-operations"], "Build a supplier scorecard for one vendor: delivery, quality, price and responsiveness metrics. Practises supplier management; needs transaction data. Outcome: a scored scorecard."),
      p("Process map", "Intermediate", ["logistics-operations", "supply-chain-planning"], "Map an order-to-delivery process: steps, handoffs, delays and waste. Practises process analysis; needs a real or shadowed process. Outcome: a current-state map with bottlenecks."),
      p("Safety stock calculation", "Intermediate", ["inventory-management", "supply-chain-planning", "data-analysis-scm"], "Calculate safety stock and reorder points for 3 SKUs using demand variability and lead-time data. Practises inventory maths; needs historical data. Outcome: a calculated reorder policy."),
      p("Network optimisation study", "Expert", ["supply-chain-planning", "logistics-operations", "risk-resilience"], "Model a distribution network change (new warehouse, lane consolidation): cost, service level and risk impact. Practises network design; needs cost and demand data. Outcome: a scenario comparison."),
      p("Supplier risk audit", "Expert", ["procurement", "risk-resilience", "supply-chain-planning"], "Audit the top 10 suppliers for concentration, financial and geopolitical risk; propose mitigation. Practises risk management; needs supplier data. Outcome: a risk register with actions."),
    ],
  ),

  "transport-operations": prof(
    [
      s("fleet-management", "Fleet and vehicle management", 3, ["fleet", "vehicles", "maintenance", "fuel", "telematics"], [], "Fleet cost and uptime are managed decisions; neglected maintenance is expensive downtime."),
      s("dispatch-operations", "Dispatch and scheduling", 3, ["dispatch", "scheduling", "routing", "operations", "coordination"], [], "Dispatch is real-time logistics; poor coordination cascades into missed deliveries."),
      s("regulatory-compliance", "Transport regulations and compliance", 2, ["regulations", "permits", "licensing", "mv act", "compliance"], [], "Transport operates under strict regulation; violations ground fleets and end careers."),
      s("safety-driving", "Safety and defensive driving", 2, ["safety", "defensive driving", "accident prevention", "fatigue", "compliance"], [], "Road safety is the industry's licence to operate; fatigue management saves lives."),
      s("customer-service-transit", "Passenger and customer service", 2, ["passengers", "customers", "service", "complaints", "communication"], [], "Public-facing transport is judged on how it treats people, not just moves them."),
      s("data-operations", "Operations data and reporting", 1, ["data", "reports", "kpi", "dashboards", "excel"], ["excel-help", "power-bi"], "Operations improve only when measured; data reveals what anecdotes hide."),
    ],
    [
      q("to-fleet", "fleet-management", "A truck's telematics shows fuel consumption rising 15% over a month. What do you check first?", ["The driver's personality", "Maintenance records, tyre condition, load changes and driving behaviour data", "Sell the truck", "Ignore it; fuel prices vary"], 1, "Fuel creep is a diagnostic signal; maintenance and behaviour are the usual causes."),
      q("to-dispatch", "dispatch-operations", "Three vehicles are delayed and a fourth breakdown is reported during peak hours. What is the correct response?", ["Wait for updates", "Re-sequence routes, notify affected customers and activate backup capacity per the contingency plan", "Cancel all deliveries", "Blame the drivers"], 1, "Dispatch is managed through re-planning and communication, not hope."),
      q("to-hours", "safety-driving", "A driver has been on duty 13 hours and wants to take one more trip. What is correct?", ["Let them finish", "Enforce hours-of-service rules; fatigue is a safety violation, not a choice", "Give them coffee and go", "Split the difference"], 1, "Fatigue management rules exist because tired drivers kill; no deadline overrides them."),
    ],
    [
      p("Fleet cost sheet", "Beginner", ["fleet-management", "data-operations"], "Build a monthly fleet cost sheet: fuel, maintenance, tyres, driver costs and cost per km. Practises fleet costing; needs fleet data. Outcome: a costed fleet report."),
      p("Route plan exercise", "Beginner", ["dispatch-operations", "customer-service-transit"], "Plan an efficient route for 10 delivery stops considering time windows and distance. Practises route planning; needs a stop list. Outcome: an optimised route sheet."),
      p("Safety inspection checklist", "Intermediate", ["safety-driving", "fleet-management", "regulatory-compliance"], "Write a pre-trip inspection checklist covering vehicle condition, documentation and driver fitness. Practises safety compliance; needs vehicle knowledge. Outcome: an inspection checklist."),
      p("Customer complaint log", "Intermediate", ["customer-service-transit", "data-operations"], "Design a complaint-handling log for a transport service: categories, response times and root causes. Practises service quality; needs complaint data. Outcome: a log with analysis."),
      p("Shift roster design", "Expert", ["dispatch-operations", "safety-driving", "regulatory-compliance"], "Design a driver roster balancing hours-of-service, demand peaks and rest requirements. Practises workforce scheduling; needs demand data. Outcome: a compliant roster."),
      p("Operations review presentation", "Expert", ["data-operations", "fleet-management", "dispatch-operations"], "Analyse one month of operations data: on-time %, cost per trip, incidents and customer scores; present findings. Practises operations analytics; needs data. Outcome: a review presentation."),
    ],
  ),

  "warehouse-automation": prof(
    [
      s("warehouse-operations", "Warehouse operations", 3, ["warehouse", "receiving", "putaway", "picking", "shipping"], [], "Warehouses are precision systems; small process errors compound into big cost and error rates."),
      s("inventory-control", "Inventory control and accuracy", 3, ["inventory", "stock counts", "accuracy", "cycle counting", "shrinkage"], [], "Inventory accuracy is the foundation of fulfilment; errors here become customer-facing failures."),
      s("safety-compliance", "Warehouse safety and compliance", 2, ["safety", "forklift", "ppe", "osha", "ergonomics"], [], "Warehouses are hazardous environments; safety compliance is non-negotiable."),
      s("automation-systems", "Automation and systems", 2, ["wms", "automation", "conveyors", "scanners", "rfid"], [], "Modern warehouses run on WMS and automation; understanding the systems is essential."),
      s("data-analytics-wh", "Data analysis and reporting", 2, ["data", "kpi", "dashboards", "excel", "reporting"], ["excel-help", "power-bi"], "Warehouse performance is measured; data drives slotting, labour and process decisions."),
      s("team-supervision", "Team supervision", 1, ["supervision", "training", "scheduling", "productivity", "morale"], [], "Warehouse output is people output; supervision decides whether systems actually work."),
    ],
    [
      q("wa-inventory", "inventory-control", "A cycle count finds 200 units missing from a fast-moving SKU. What do you do?", ["Adjust the count and move on", "Investigate: recount, check receiving/shipping records, look for mis-picks and process gaps before adjusting", "Blame the counter", "Write it off immediately"], 1, "Inventory variances are symptoms; root cause must be found or it recurs."),
      q("wa-safety", "safety-compliance", "A forklift operator is spotted without a seatbelt in a busy aisle. What is correct?", ["Ignore it; they are experienced", "Stop the operation, enforce PPE/seatbelt policy and retrain — safety violations are zero-tolerance", "Report to their manager later", "Give them a warning verbally"], 1, "Safety rules exist because one moment of carelessness causes serious injury."),
      q("wa-wms", "automation-systems", "Orders are being picked but the WMS shows wrong quantities. What is the likely cause?", ["The scanner is broken", "Process breakdown: receiving not scanned, cycle count drift, or bypassed putaway steps — trace the transaction flow", "Too many orders", "The Wi-Fi is slow"], 1, "WMS discrepancies trace to process adherence, not the system itself."),
    ],
    [
      p("Putaway optimisation", "Beginner", ["warehouse-operations", "inventory-control"], "Analyse current putaway locations for 20 SKUs and propose a slotting improvement by velocity. Practises warehouse optimisation; needs SKU movement data. Outcome: a slotting recommendation."),
      p("Safety walkthrough", "Beginner", ["safety-compliance", "warehouse-operations"], "Conduct a safety walkthrough of a simulated warehouse and document five hazards with corrective actions. Practises hazard identification; needs a checklist. Outcome: a safety report."),
      p("Cycle count programme", "Intermediate", ["inventory-control", "data-analytics-wh", "warehouse-operations"], "Design a cycle count programme: frequency by ABC class, count methods and variance thresholds. Practises inventory control; needs SKU classification. Outcome: a count schedule."),
      p("Pick path analysis", "Intermediate", ["warehouse-operations", "automation-systems", "data-analytics-wh"], "Analyse pick paths for a wave of orders and propose batching/zone improvements. Practises process optimisation; needs order data. Outcome: an optimised pick plan."),
      p("WMS implementation plan", "Expert", ["automation-systems", "warehouse-operations", "data-analytics-wh"], "Write an implementation plan for a WMS rollout: data migration, training, testing and go-live. Practises systems implementation; needs process documentation. Outcome: an implementation plan."),
      p("Warehouse KPI dashboard", "Expert", ["data-analytics-wh", "warehouse-operations", "team-supervision"], "Build a dashboard tracking warehouse KPIs: pick rate, accuracy, on-time shipment, safety incidents. Practises performance measurement; needs transaction data. Outcome: a KPI dashboard."),
    ],
  ),
};
