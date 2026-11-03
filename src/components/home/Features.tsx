import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import { EntranceMock, InsightsMock, SkillLensMock } from "./Mocks";

type Feature = {
  badge: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  linkLabel: string;
  visual: ReactNode;
};

const features: Feature[] = [
  {
    badge: "Entrance Exams",
    title: "Entrance Roadmap",
    description:
      "Explore entrance exams across India, understand eligibility and important dates, and follow a step-by-step preparation plan to reach your academic goals.",
    tags: ["Exam Discovery", "Preparation Roadmaps"],
    href: "/entrance-roadmap",
    linkLabel: "Explore Entrance Roadmap",
    visual: <EntranceMock />,
  },
  {
    badge: "AI Assistant",
    title: "SkillLens",
    description:
      "Explore role-based learning paths with recommended courses, practical projects, and structured stages from beginner to advanced.",
    tags: ["Personalised Roadmaps", "Course Recommendations", "Project Ideas"],
    href: "/skilllens",
    linkLabel: "Try SkillLens",
    visual: <SkillLensMock />,
  },
  {
    badge: "Insights",
    title: "Industry Insights",
    description:
      "Explore trending technologies, required skills, and hiring expectations in different industries, with data linked to its source.",
    tags: ["Skills in Demand", "Salary Insights", "Career Pathways"],
    href: "/industry-insights",
    linkLabel: "Explore Industry Insights",
    visual: <InsightsMock />,
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-16 sm:gap-24">
        <Reveal>
          <SectionHeader
            badge="Coach AI Features"
            title="Smart AI Tools for Student Career Guidance"
            description="Coach AI helps students analyze skills, explore career paths, and receive personalized guidance using artificial intelligence."
          />
        </Reveal>
        <div className="flex flex-col gap-16 sm:gap-24">
          {features.map((f, i) => (
            <div key={f.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
              <Reveal className={cn("mx-auto w-full max-w-[460px]", i % 2 === 1 && "md:order-2")}>{f.visual}</Reveal>
              <Reveal delay={0.1} className="flex flex-col items-start gap-4">
                <Badge>{f.badge}</Badge>
                <h3 className="text-[28px] leading-tight font-medium tracking-[-0.02em] sm:text-[32px]">{f.title}</h3>
                <p className="max-w-[440px] text-base leading-relaxed text-fg-soft">{f.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-card border border-border bg-surface px-3 py-1.5 text-sm text-fg-strong"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <Link
                  href={f.href}
                  className="group mt-1 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-colors hover:text-fg"
                >
                  {f.linkLabel}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
