import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export const metadata: Metadata = {
  title: "Entrance Roadmap",
  description:
    "Discover Indian entrance exams, official eligibility and dates, and build a personalised preparation plan.",
};

export default function EntranceRoadmapPage() {
  return (
    <ModulePlaceholder
      badge="Entrance Exams"
      title="Entrance Roadmap"
      description="Discover Indian entrance exams, understand official eligibility and dates, and follow a personalised preparation plan."
      features={[
        "Entrance-exam catalogue with search and filters",
        "Official eligibility criteria",
        "Official dates and notifications",
        "Exam pattern and syllabus",
        "Application guidance",
        "Personalised preparation plans and progress",
      ]}
    />
  );
}
