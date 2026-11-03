import { ArrowUpRight, Clock, GitBranch, Zap, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { SkillLensForm } from "@/components/skilllens/SkillLensForm";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Starfield } from "@/components/ui/Starfield";

export const metadata: Metadata = {
  title: "SkillLens",
  description:
    "Assess your skills against your target role, find priority skill gaps and get a personalised learning roadmap with courses and projects.",
};

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Zap,
    title: "Skill Gap Detection",
    text: "Finds missing skills for your target role and tells you what to learn.",
  },
  {
    icon: GitBranch,
    title: "Smart Analysis",
    text: "Analyses your skills and gives results based on your desired role.",
  },
  {
    icon: Clock,
    title: "Personalised Roadmap",
    text: "Builds a step-by-step learning roadmap with recommended courses and practical projects.",
  },
];

const guide = [
  {
    title: "What is SkillLens?",
    items: [
      "Analyses your current skills and role",
      "Identifies skill gaps for your target role",
      "Suggests projects and learning resources",
      "Builds a structured career roadmap",
    ],
  },
  {
    title: "How it works",
    items: ["Enter your current role and skills", "Choose your target role", "Get AI-powered insights and a roadmap"],
    ordered: true,
  },
  {
    title: "What you'll get",
    items: ["Personalised roadmap", "Skill gap analysis", "Recommended projects and courses", "Clear next steps"],
  },
];

export default function SkillLensPage() {
  return (
    <>
      <section className="relative flex min-h-[70svh] items-center overflow-hidden">
        <Starfield />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[110px] sm:size-[440px]"
        />
        <Container className="relative flex flex-col items-center gap-6 py-20 text-center sm:py-28">
          <p className="flex animate-fade-up flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-surface p-1 text-xs sm:text-sm">
            <span className="rounded-full bg-brand px-3 py-1 text-fg">AI Career Guidance Platform</span>
            <span className="px-2 text-fg-strong">Skill Analysis &amp; Career Insights</span>
          </p>
          <h1 className="animate-fade-up text-[44px] leading-[1.05] font-medium tracking-[-0.03em] [animation-delay:80ms] sm:text-[56px] lg:text-[64px]">
            SkillLens AI
          </h1>
          <p className="max-w-[560px] animate-fade-up text-base leading-relaxed text-fg-soft [animation-delay:160ms] sm:text-lg">
            Generate a personalised skill roadmap based on your current role, skills, and target career path.
          </p>
          <div className="flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:240ms]">
            <ButtonLink href="#analyze">
              <span className="inline-flex items-center gap-1.5">
                Analyze Skills <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </ButtonLink>
            <ButtonLink href="#why" variant="secondary">
              Learn More
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section id="why" className="scroll-mt-20 py-20 sm:py-28">
        <Container className="flex flex-col gap-12">
          <Reveal>
            <SectionHeader
              title="Why use SkillLens?"
              description="Discover how SkillLens analyses your skills and turns the results into a clear plan."
            />
          </Reveal>
          <ul className="mx-auto grid w-full max-w-[1000px] gap-5 md:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal
                as="li"
                key={r.title}
                delay={i * 0.08}
                className="relative flex flex-col gap-3 overflow-hidden rounded-card border border-border bg-surface p-6"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70 glow-corner" />
                <IconTile icon={r.icon} className="relative border-0 bg-transparent" />
                <h3 className="relative text-xl font-medium">{r.title}</h3>
                <p className="relative text-[15px] leading-relaxed text-fg-soft">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="analyze" className="relative scroll-mt-20 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside
            aria-label="SkillLens guide"
            className="order-2 flex flex-col gap-8 lg:sticky lg:top-24 lg:order-1 lg:self-start lg:border-r lg:border-border lg:pr-8"
          >
            <p className="border-b border-border pb-4 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
              SkillLens Guide
            </p>
            {guide.map((g) => {
              const List = g.ordered ? "ol" : "ul";
              return (
                <div key={g.title} className="flex flex-col gap-3 border-b border-border pb-6 last:border-0">
                  <h2 className="text-lg font-medium">{g.title}</h2>
                  <List className="flex flex-col gap-2">
                    {g.items.map((item, i) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-snug text-fg-soft">
                        <span aria-hidden="true" className="mt-0.5 text-xs text-accent">
                          {g.ordered ? `${i + 1}.` : "•"}
                        </span>
                        {item}
                      </li>
                    ))}
                  </List>
                </div>
              );
            })}
          </aside>
          <div className="order-1 flex w-full max-w-[680px] flex-col gap-8 lg:order-2">
            <div className="flex flex-col gap-4">
              <h2 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[56px]">
                SkillLens AI
              </h2>
              <p className="text-lg leading-relaxed text-muted sm:text-xl">
                Generate personalised roadmaps based on your current skills and desired role.
              </p>
            </div>
            <SkillLensForm />
          </div>
        </Container>
      </section>
    </>
  );
}
