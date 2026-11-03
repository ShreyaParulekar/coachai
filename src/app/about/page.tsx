import { BarChart3, ChevronRight, Shapes, Zap, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LetterTitle } from "@/components/about/LetterTitle";
import { Container } from "@/components/ui/Container";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { FaqSection } from "@/components/ui/FaqSection";
import { GlowOrbs } from "@/components/ui/GlowOrbs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutFaqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Coach AI brings career exploration, skill development and entrance-exam planning into one student-focused experience.",
};

const approach: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BarChart3,
    title: "Explore Possibilities",
    text: "Discover career paths, academic options, and opportunities worth exploring.",
  },
  {
    icon: Shapes,
    title: "Understand What You Need",
    text: "Learn about relevant skills, qualifications, and preparation requirements.",
  },
  {
    icon: Zap,
    title: "Take Your Next Step",
    text: "Turn what you've discovered into practical learning and preparation plans.",
  },
];

const modules = [
  {
    title: "Entrance Roadmap",
    text: "Discover entrance exams across India, understand eligibility and important dates, and explore preparation plans.",
    href: "/entrance-roadmap",
  },
  {
    title: "SkillLens",
    text: "Explore role-based skill requirements, recommended courses, practical projects, and structured learning roadmaps.",
    href: "/skilllens",
  },
  {
    title: "Industry Insights",
    text: "Explore industries, career roles, in-demand skills, and relevant employment trends.",
    href: "/industry-insights",
  },
  {
    title: "Skill-Building Projects",
    text: "Find practical project ideas to apply your knowledge and strengthen your skills.",
    href: "/skilllens#analyze",
  },
];

const problems = [
  "Too many career options and pathways.",
  "Unclear skill and qualification requirements.",
  "Information scattered across different sources.",
  "Lack of structured career guidance.",
  "Difficulty tracking career progress.",
];

const solutions = [
  "Explore career paths in one place.",
  "Understand skills and learning requirements.",
  "Discover entrance exams and preparation information.",
  "Access structured learning roadmaps.",
  "Turn exploration into practical action.",
];

function CompareCard({ title, items, highlight }: { title: string; items: string[]; highlight?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-5 rounded-card border border-border p-6 sm:p-7 ${highlight ? "glow-corner" : "bg-surface"}`}
    >
      <h3 className="text-xl font-medium">{title}</h3>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-[15px] leading-snug text-fg-strong">
            <ChevronRight
              aria-hidden="true"
              className={`mt-0.5 size-4 shrink-0 ${highlight ? "text-accent" : "text-muted"}`}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24">
        <GlowOrbs className="opacity-50" />
        <Container className="relative">
          <SectionHeader
            as="h1"
            badge="About Coach AI"
            title="AI Career Guidance Platform"
            description="Coach AI brings career exploration, skill development, and entrance-exam planning into one student-focused experience. We believe that clarity comes from a structured, personal approach to decision-making."
            className="max-w-[820px] animate-fade-up"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <SectionHeader
              badge="Our Approach"
              title="A Little Clarity Can Change Your Direction"
              description="Choosing what comes next can feel overwhelming. Coach AI brings together the information, resources, and guidance students need to make more informed decisions."
            />
          </Reveal>
          <ul className="mx-auto grid w-full max-w-[960px] gap-5 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={i * 0.08}
                className="flex flex-col gap-3 rounded-card border border-border p-6 glow-corner"
              >
                <h3 className="flex items-center gap-3 text-xl leading-tight font-medium">
                  <a.icon aria-hidden="true" className="size-5 shrink-0" />
                  {a.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-fg-soft">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <SectionHeader
              badge="Our Modules"
              title="One Platform. Different Ways Forward."
              description="Explore the tools that help you understand your options and plan your next steps."
            />
          </Reveal>
          <ul className="mx-auto grid w-full max-w-[960px] gap-5 md:grid-cols-2">
            {modules.map((m, i) => (
              <Reveal as="li" key={m.title} delay={(i % 2) * 0.08}>
                <Link
                  href={m.href}
                  className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-card border border-border bg-surface p-6 transition-colors hover:border-border-soft"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 glow-bottom group-hover:opacity-100"
                  />
                  <LetterTitle text={m.title} className="relative text-xl font-medium" />
                  <p className="relative text-[15px] leading-relaxed text-fg-soft">{m.text}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <SectionHeader
              badge="Why us"
              title="The Career Guidance Problem"
              description="Students often struggle to choose the right career path due to scattered tools, lack of mentorship, and unclear skill roadmaps. Coach AI brings these pieces together in one guided platform."
            />
          </Reveal>
          <Reveal className="mx-auto grid w-full max-w-[800px] gap-5 md:grid-cols-2">
            <CompareCard title="The Problem" items={problems} />
            <CompareCard title="Our Approach" items={solutions} highlight />
          </Reveal>
        </Container>
      </section>

      <FaqSection items={aboutFaqs} description="Quick answers about Coach AI and how it works." />

      <CtaPanel
        title="Start Exploring Your Options"
        description="Analyse your skills, discover entrance exams, and understand industries, all in one place."
        cta={{ label: "Start SkillLens", href: "/skilllens" }}
      />
    </>
  );
}
