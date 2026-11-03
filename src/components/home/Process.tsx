import Image from "next/image";
import {
  Bot,
  Compass,
  FileText,
  GraduationCap,
  Lightbulb,
  ListChecks,
  RefreshCw,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

function StepVisual({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="mt-6 flex min-h-[170px] items-center justify-center rounded-card border border-border bg-surface-deep p-4"
    >
      {children}
    </div>
  );
}

const profileItems = [
  { icon: UserRound, label: "Academic profile" },
  { icon: Lightbulb, label: "Interest analysis" },
  { icon: Target, label: "Goal identification" },
  { icon: GraduationCap, label: "Academic analysis" },
  { icon: Compass, label: "Career analysis" },
];

function ProfileScan() {
  return (
    <StepVisual>
      <div className="grid w-full items-center gap-4 sm:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-3">
          <div className="relative size-24 overflow-hidden rounded-full border border-border">
            <div className="absolute inset-0 animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,rgb(129_74_200/0.8)_360deg)] motion-reduce:animate-none" />
            <div className="absolute inset-[30%] rounded-full border border-border-soft" />
          </div>
          <p className="text-[11px] text-muted">Analysing your profile…</p>
        </div>
        <ul className="flex flex-col gap-1.5">
          {profileItems.map((p) => (
            <li
              key={p.label}
              className="flex items-center gap-2 rounded-[6px] border border-border bg-surface px-2.5 py-1.5 text-[11px] text-fg-strong"
            >
              <p.icon className="size-3.5 text-fg-soft" /> {p.label}
            </li>
          ))}
        </ul>
      </div>
    </StepVisual>
  );
}

function AnalysisWindow() {
  const lines: [string, string][] = [
    ["interests", "design, technology"],
    ["skills", "sketching, HTML, research"],
    ["goal", "UX Designer"],
  ];
  return (
    <StepVisual>
      <div className="w-full overflow-hidden rounded-card border border-border bg-surface font-mono text-[11px] leading-relaxed">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-border-soft" />
          <span className="size-2 rounded-full bg-border-soft" />
          <span className="size-2 rounded-full bg-border-soft" />
          <span className="ml-2 flex items-center gap-1 text-[10px] text-muted">
            <FileText className="size-3" /> profile
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-3 py-3 text-fg-soft">
          {lines.map(([k, v]) => (
            <p key={k} className="truncate">
              <span className="text-accent">{k}</span>: {v}
            </p>
          ))}
          <p className="mt-1.5 text-muted">→ matching with verified career data…</p>
          <p className="text-fg">→ career paths · skill gaps · next steps</p>
        </div>
      </div>
    </StepVisual>
  );
}

function SystemLink() {
  return (
    <StepVisual>
      <div className="flex w-full items-center justify-center gap-3 sm:gap-6">
        <div className="flex flex-col items-center gap-2">
          <span className="flex size-14 items-center justify-center rounded-full border border-border bg-surface">
            <Image src="/brand/coach-ai-star.png" alt="" width={30} height={30} />
          </span>
          <span className="text-[11px] text-fg-strong">Coach AI System</span>
        </div>
        <div className="relative h-px max-w-[120px] flex-1 overflow-hidden bg-border">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-[slide_2.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-accent to-transparent motion-reduce:animate-none" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="flex size-14 items-center justify-center rounded-full border border-border bg-surface text-accent">
            <Bot className="size-6" />
          </span>
          <span className="text-[11px] text-fg-strong">AI Career Analysis</span>
        </div>
      </div>
    </StepVisual>
  );
}

const guidanceItems = [
  { icon: RefreshCw, title: "Updated suggestions", text: "Your plan adapts as your goals change" },
  { icon: ListChecks, title: "Skill development suggestions", text: "Recommended skills based on career goals" },
  { icon: TrendingUp, title: "Industry trend insights", text: "Market information from verified sources" },
];

function GuidanceList() {
  return (
    <StepVisual>
      <ul className="flex w-full flex-col gap-2">
        {guidanceItems.map((g) => (
          <li key={g.title} className="flex items-center gap-3 rounded-[6px] border border-border bg-surface px-3 py-2">
            <g.icon className="size-4 shrink-0 text-fg-soft" />
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-fg">{g.title}</p>
              <p className="truncate text-[10px] text-muted">{g.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </StepVisual>
  );
}

const steps = [
  {
    title: "Explore Your Interests",
    text: "Discover your interests, strengths, academic background, and goals to start exploring suitable career directions.",
    visual: <ProfileScan />,
  },
  {
    title: "AI-Powered Analysis",
    text: "AI processes your inputs alongside relevant career, skill, and educational information to identify suitable options.",
    visual: <AnalysisWindow />,
  },
  {
    title: "Career Path Visualization",
    text: "Coach AI turns the analysis into relevant career paths, skill recommendations, learning resources, or entrance-exam preparation steps.",
    visual: <SystemLink />,
  },
  {
    title: "Continuous Career Guidance",
    text: "Coach AI can help you reassess your options and adjust your plan as your goals evolve.",
    visual: <GuidanceList />,
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <Reveal>
          <SectionHeader
            badge="Our Process"
            title="How Coach AI Guides Your Career"
            description="Coach AI analyzes student interests, skills, and goals to recommend the most suitable career paths using intelligent AI guidance."
          />
        </Reveal>
        <ol className="mx-auto grid w-full max-w-[920px] gap-5 md:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 2) * 0.1}
              className="flex flex-col rounded-card border border-border bg-surface p-5 sm:p-6"
            >
              <Badge className="w-fit px-2.5 py-1 text-xs">Step {i + 1}</Badge>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{s.text}</p>
              {s.visual}
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
