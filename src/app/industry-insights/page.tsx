import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export const metadata: Metadata = {
  title: "Industry Insights",
  description:
    "Explore industries, career roles, skills in demand and India/global comparisons backed by cited sources.",
};

export default function IndustryInsightsPage() {
  return (
    <ModulePlaceholder
      badge="Insights"
      title="Industry Insights"
      description="Explore industries, career roles, skills in demand and India/global comparisons backed by cited sources."
      features={[
        "Industry exploration",
        "Career-role exploration",
        "India/global comparisons",
        "Verified salary and market information",
        "Skills in demand",
        "Industry trends and career pathways",
      ]}
    />
  );
}
