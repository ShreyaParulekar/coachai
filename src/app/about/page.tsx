import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export const metadata: Metadata = {
  title: "About",
  description:
    "Coach AI brings career exploration, skill development and entrance-exam planning into one student-focused experience.",
};

export default function AboutPage() {
  return (
    <ModulePlaceholder
      badge="About Coach AI"
      title="AI Career Guidance Platform"
      description="Coach AI brings career exploration, skill development, and entrance-exam planning into one student-focused experience."
      features={["Our approach", "Our modules", "The career guidance problem", "FAQs"]}
    />
  );
}
