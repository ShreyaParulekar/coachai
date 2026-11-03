import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export const metadata: Metadata = {
  title: "SkillLens",
  description: "Generate a personalised skill roadmap based on your current role, skills and target career path.",
};

export default function SkillLensPage() {
  return (
    <ModulePlaceholder
      badge="Skill Analysis & Career Insights"
      title="SkillLens AI"
      description="Generate a personalised skill roadmap based on your current role, skills, and target career path."
      features={[
        "Career snapshot",
        "Skill assessment",
        "Priority skill gaps",
        "Personalised learning roadmap",
        "Recommended courses",
        "Recommended projects",
        "Your next best step",
      ]}
    />
  );
}
