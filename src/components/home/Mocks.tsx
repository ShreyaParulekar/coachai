import Image from "next/image";
import {
  BookOpenCheck,
  Check,
  ClipboardCheck,
  Compass,
  Globe,
  LayoutGrid,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Dark rounded frame shared by the decorative product previews. */
export function MockFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden rounded-[20px] border border-border bg-surface p-4 sm:p-6",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-60 before:glow-bottom",
        className,
      )}
    >
      <div className="relative rounded-panel border border-border bg-surface-deep p-3 sm:p-4">{children}</div>
    </div>
  );
}

const entranceSteps = [
  { icon: Search, title: "Search entrance exams", text: "Find exams that match your interests" },
  { icon: LayoutGrid, title: "Explore exam categories", text: "Browse engineering, medical, design and more" },
  { icon: ClipboardCheck, title: "Check eligibility", text: "Understand requirements and important dates" },
  { icon: Compass, title: "Build your roadmap", text: "Get a step-by-step preparation plan" },
  { icon: BookOpenCheck, title: "Track your preparation", text: "Stay organised with milestones and revision" },
];

export function EntranceMock() {
  return (
    <MockFrame>
      <div className="mb-3 flex gap-1 rounded-card border border-border bg-surface p-1 text-[11px] font-medium sm:text-xs">
        <span className="rounded-[6px] bg-border px-2.5 py-1 text-fg">Exam Preparation</span>
        <span className="px-2.5 py-1 text-fg-soft">Entrance Roadmap</span>
      </div>
      <ul className="flex flex-col">
        {entranceSteps.map((s, i) => (
          <li
            key={s.title}
            className={cn(
              "flex items-center gap-3 border-b border-border-faint py-2.5 last:border-0",
              i > 2 && "opacity-50",
            )}
          >
            <s.icon className="size-4 shrink-0 text-fg-soft" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-fg sm:text-[13px]">{s.title}</p>
              <p className="truncate text-[10px] text-muted sm:text-[11px]">{s.text}</p>
            </div>
            <span
              className={cn(
                "flex size-4 items-center justify-center rounded-[4px] border",
                i < 2 ? "border-brand bg-brand text-fg" : "border-border",
              )}
            >
              {i < 2 ? <Check className="size-3" /> : null}
            </span>
          </li>
        ))}
      </ul>
    </MockFrame>
  );
}

export function SkillLensMock() {
  return (
    <MockFrame>
      <div className="flex flex-col items-center gap-2 py-2 text-center">
        <Image src="/brand/coach-ai-star.png" alt="" width={44} height={44} className="animate-pulse" />
        <p className="text-sm font-medium text-fg">SkillLens AI</p>
        <p className="max-w-[260px] text-[10px] leading-relaxed text-muted sm:text-[11px]">
          Generate a personalised skill roadmap based on your current role, skills and target career path.
        </p>
      </div>
      <div className="mt-3 grid gap-2 rounded-card border border-border bg-surface p-3 sm:grid-cols-2">
        {["Current role", "Target role", "Current skills", "Learning style"].map((label) => (
          <div key={label} className="flex flex-col gap-1.5">
            <span className="text-[9px] font-semibold tracking-wider text-accent uppercase">{label}</span>
            <span className="h-1.5 w-full rounded-full bg-border" />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-card bg-brand px-3 py-1.5 text-[11px] font-medium text-fg">
        <Sparkles className="size-3" /> Analyze Skills
      </div>
    </MockFrame>
  );
}

const roles = ["UX Designer", "Frontend Developer", "Data Analyst", "Product Manager"];

export function InsightsMock() {
  return (
    <MockFrame>
      <div className="flex items-center justify-between rounded-card border border-border bg-surface px-3 py-2 text-xs text-fg">
        Exploring industry trends…
        <Loader2 className="size-3.5 animate-spin text-accent motion-reduce:animate-none" />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-medium sm:text-[11px]">
        {["AI & Data", "Web Development", "Cloud Computing"].map((c, i) => (
          <span key={c} className={cn("rounded-[6px] px-2 py-1", i === 0 ? "bg-border text-fg" : "text-fg-soft")}>
            {c}
          </span>
        ))}
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {roles.map((r) => (
          <li key={r} className="rounded-card border border-border bg-surface p-2.5">
            <p className="text-xs font-medium text-fg">{r}</p>
            <div className="mt-2 flex flex-col gap-1.5">
              <span className="flex items-center gap-2 text-[9px] text-muted">
                Demand trend <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-brand to-transparent" />
              </span>
              <span className="flex items-center gap-2 text-[9px] text-muted">
                Salary range <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-accent/70 to-transparent" />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between px-1 text-[9px] text-muted sm:text-[10px]">
        {["Salary trends", "Hiring trends", "Skill demand"].map((t) => (
          <span key={t} className="flex items-center gap-1">
            <Globe className="size-3" /> {t}
          </span>
        ))}
      </div>
    </MockFrame>
  );
}
