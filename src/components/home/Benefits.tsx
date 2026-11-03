import { ArrowUpRight, ChartPie, Clock, GitBranch, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const benefits: { icon: LucideIcon; title: string; text: string; href: string }[] = [
  {
    icon: GitBranch,
    title: "SkillLens",
    text: "AI-powered skill analysis with roadmap stages, targeted courses, and practical projects from beginner to advanced.",
    href: "/skilllens",
  },
  {
    icon: Clock,
    title: "Entrance Roadmap",
    text: "Explore entrance exams, official eligibility and dates, and step-by-step preparation plans.",
    href: "/entrance-roadmap",
  },
  {
    icon: ChartPie,
    title: "Industry Insights",
    text: "Explore market outlook, in-demand skills, and source-linked salary information for your target industry.",
    href: "/industry-insights",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <Reveal>
          <SectionHeader
            badge="Benefits"
            title="The Key Benefits of Coach AI for Your Career Planning"
            description="Explore careers, understand your skills, and plan entrance-exam preparation in one place, with guidance grounded in verified information."
          />
        </Reveal>
        <ul className="grid gap-5 md:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 0.08}>
              <Link
                href={b.href}
                className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-card border border-border bg-surface p-6 transition-colors hover:border-border-soft"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70 glow-corner" />
                <span className="relative flex items-center justify-between">
                  <IconTile icon={b.icon} />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  />
                </span>
                <h3 className="relative mt-2 text-xl font-medium">{b.title}</h3>
                <p className="relative text-[15px] leading-relaxed text-fg-soft">{b.text}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
