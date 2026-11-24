import { ArrowUpRight, Check, Compass, Loader2, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { KIND_LABEL } from "@/data/skilllens/pathways";
import type { AlternativesResult } from "@/lib/skilllens/alternatives";
import { RATING_LABELS, type SkillLensReport as Report } from "@/lib/skilllens/score";

export type AlternativesStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; result: AlternativesResult };

const PRIORITY_STYLE = {
  High: "border-red-300/50 text-red-200",
  Medium: "border-amber-300/50 text-amber-200",
  Low: "border-border text-muted",
} as const;

function Panel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("flex flex-col gap-4 rounded-panel border border-border bg-surface p-6", className)}>
      <h3 className="text-lg font-medium text-fg">{title}</h3>
      {children}
    </section>
  );
}

export function SkillLensReport({
  report,
  aiConfigured,
  onReset,
  onExploreAlternatives,
  alternatives,
  onSelectAlternative,
}: {
  report: Report;
  aiConfigured: boolean;
  onReset?: () => void;
  onExploreAlternatives?: () => void;
  alternatives?: AlternativesStatus;
  onSelectAlternative?: (roleId: string) => void;
}) {
  return (
    <article aria-labelledby="report-title" className="flex flex-col gap-5">
      <header className="flex flex-col gap-5 rounded-panel border border-border p-6 glow-corner sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
              {report.trackId === "custom" ? "Custom career assessment" : "Career readiness report"}
            </p>
            <h2 id="report-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              {report.trackTitle}
            </h2>
            {report.trackId === "custom" ? (
              <p className="text-sm text-muted">
                Limited self-assessment based on your entered skills — recommendations are general guidance, not verified professional requirements.
              </p>
            ) : null}
          </div>
          <div className="flex gap-2 print:hidden">
            {onReset ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-9 items-center gap-1.5 rounded-card border border-border px-3 text-sm text-fg-soft hover:text-fg"
              >
                <RotateCcw aria-hidden="true" className="size-4" /> Start over
              </button>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-5xl font-medium tracking-[-0.03em] tabular-nums">{report.readiness}%</span>
            <span className="rounded-full border border-border-soft px-3 py-1 text-sm text-fg-strong">
              {report.bandLabel}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Readiness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={report.readiness}
            className="h-2 overflow-hidden rounded-full bg-surface-deep"
          >
            <div className="h-full rounded-full bg-accent" style={{ width: `${report.readiness}%` }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-[15px] leading-relaxed text-fg-soft">{report.narrative.summary}</p>
          <p className="text-[15px] leading-relaxed text-fg">
            <strong className="font-medium">Next step:</strong> {report.narrative.nextStep}
          </p>
          <p className="text-xs text-muted">
            {report.narrative.source === "ai"
              ? "Explanation written by AI from your scores. The scores themselves are calculated by fixed rules."
              : aiConfigured
                ? "The AI explanation was unavailable, so this summary was generated from your scores."
                : "Generated from your scores by SkillLens rules."}
          </p>
        </div>
      </header>

      <Panel title="Skill breakdown">
        <ul className="flex flex-col gap-3">
          {report.skills.map((s) => (
            <li key={s.id} className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-fg">{s.name}</span>
                <span className="flex items-center gap-2 text-xs text-muted">
                  {RATING_LABELS[s.rating]}
                  {s.quiz ? (
                    <span className={s.quiz === "correct" ? "text-emerald-300" : "text-red-300"}>
                      · scenario {s.quiz === "correct" ? "correct" : "missed"}
                    </span>
                  ) : null}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-surface-deep" aria-hidden="true">
                <div className="h-full rounded-full bg-brand" style={{ width: `${Math.round(s.level * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="Strengths">
          {report.strengths.length ? (
            <ul className="flex flex-col gap-2">
              {report.strengths.map((s) => (
                <li key={s.id} className="flex items-start gap-2 text-sm text-fg-soft">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                  {s.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">
              No strengths yet at “working knowledge” level. That is normal at the start; the roadmap below shows where
              to begin.
            </p>
          )}
        </Panel>
        <Panel title="Skill gaps">
          {report.gaps.length ? (
            <ul className="flex flex-col gap-2">
              {report.gaps.map((g) => (
                <li key={g.id} className="flex items-start justify-between gap-3 text-sm text-fg-soft">
                  {g.name}
                  <span
                    className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[11px]", PRIORITY_STYLE[g.priority])}
                  >
                    {g.priority}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">No major gaps. Focus on projects that prove your skills.</p>
          )}
        </Panel>
      </div>

      <Panel title="Your roadmap">
        <ol className="flex flex-col gap-4">
          {report.roadmap.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-soft text-sm text-fg"
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-medium text-fg">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </p>
                <p className="text-sm text-fg-soft">Focus: {step.focus.join(" · ")}</p>
                <p className="text-sm text-muted">Outcome: {step.outcome}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title={report.projectsTitle ?? "Practical projects"}>
          <ul className="flex flex-col gap-4">
            {report.projects.map((p) => (
              <li key={p.title} className="flex flex-col gap-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-fg">
                  {p.title}
                  <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-normal text-muted">
                    {p.level}
                  </span>
                </p>
                <p className="text-sm text-fg-soft">{p.description}</p>
              </li>
            ))}
          </ul>
        </Panel>
        {report.resources.length ? (
          <Panel title="Learning resources">
            <ul className="flex flex-col gap-3">
              {report.resources.map((r) => (
                <li key={r.id}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1 text-sm text-fg hover:underline"
                  >
                    {r.title}
                    <ArrowUpRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-muted" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                  <p className="text-xs text-muted">{r.provider}</p>
                </li>
              ))}
            </ul>
          </Panel>
        ) : null}
        {report.pathways?.length ? (
          <Panel title="Education & Examination Pathways">
            <p className="mb-3 text-xs text-muted">
              Family-level guidance — always verify current requirements on the official source before applying.
            </p>
            <ul className="flex flex-col gap-4">
              {report.pathways.map((p, i) => (
                <li key={i} className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-fg">{p.title}</p>
                    <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted">
                      {KIND_LABEL[p.kind]} · {p.level}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[11px]",
                        p.requirement === "required"
                          ? "border-accent/50 text-accent"
                          : "border-border text-muted",
                      )}
                    >
                      {p.requirement === "required" ? "Required" : p.requirement === "preferred" ? "Preferred" : p.requirement === "optional" ? "Optional" : "Varies"}
                    </span>
                  </div>
                  <p className="text-sm text-fg-soft">{p.purpose}</p>
                  {p.eligibility ? <p className="text-xs text-muted">Eligibility: {p.eligibility}</p> : null}
                  <p className="text-xs text-muted">Route: {p.route}</p>
                  <a
                    href={p.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
                  >
                    Official source
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                    {p.examSlug ? " · also in Entrance Roadmap" : ""}
                  </a>
                </li>
              ))}
            </ul>
          </Panel>
        ) : report.resources.length === 0 ? (
          <Panel title="Education & Examination Pathways">
            <p className="text-sm text-muted">
              No verified education or examination pathway is currently available for this role. Check official
              sources for the latest requirements.
            </p>
          </Panel>
        ) : null}
      </div>

      {onExploreAlternatives || alternatives?.kind === "done" ? (
        <Panel title="Explore other possibilities in your field">
          {alternatives?.kind === "done" ? (
            alternatives.result.alternatives.length ? (
              <>
                <ul className="flex flex-col gap-4">
                  {alternatives.result.alternatives.map((a) => (
                    <li key={a.id} className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-medium text-fg">{a.title}</p>
                        {onSelectAlternative ? (
                          <button
                            type="button"
                            onClick={() => onSelectAlternative(a.id)}
                            className="rounded-card border border-border px-2.5 py-1 text-xs text-fg-soft hover:border-accent hover:text-fg"
                          >
                            Assess this role
                          </button>
                        ) : null}
                      </div>
                      <p className="text-xs text-muted">
                        {a.industryTitle} · {a.specializationTitle}
                        {a.subTitle ? ` · ${a.subTitle}` : ""}
                      </p>
                      <p className="text-sm text-fg-soft">{a.reason}</p>
                      {a.sharedSkills?.length ? (
                        <p className="text-xs text-muted">Skills that transfer: {a.sharedSkills.join(", ")}</p>
                      ) : null}
                      {a.missingSkills?.length ? (
                        <p className="text-xs text-muted">To develop: {a.missingSkills.join(", ")}</p>
                      ) : null}
                      {a.differsFrom ? <p className="text-xs text-muted">{a.differsFrom}</p> : null}
                      {a.learnPath?.length ? (
                        <details className="text-xs text-muted">
                          <summary className="cursor-pointer hover:text-fg">Transition pathway</summary>
                          <ol className="mt-1 flex list-decimal flex-col gap-0.5 pl-4">
                            {a.learnPath.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </details>
                      ) : null}
                      {a.projects?.length ? (
                        <p className="text-xs text-muted">
                          Starter projects: {a.projects.map((p) => `${p.title} (${p.level})`).join(" · ")}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted">
                  {alternatives.result.source === "ai"
                    ? "Suggestions written by AI from your assessment and the career taxonomy."
                    : "Suggestions based on roles near yours in the career taxonomy."}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted">
                No close alternatives found in the taxonomy for this role yet.
              </p>
            )
          ) : alternatives?.kind === "loading" ? (
            <p className="flex items-center gap-2 text-sm text-fg-soft">
              <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
              Finding career possibilities near {report.trackTitle}…
            </p>
          ) : alternatives?.kind === "error" ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm text-red-200">{alternatives.message}</p>
              {onExploreAlternatives ? (
                <button
                  type="button"
                  onClick={onExploreAlternatives}
                  className="self-start text-sm text-accent underline underline-offset-2 hover:text-fg"
                >
                  Try again
                </button>
              ) : null}
            </div>
          ) : onExploreAlternatives ? (
            <button
              type="button"
              onClick={onExploreAlternatives}
              className="inline-flex h-11 w-fit items-center gap-2 rounded-card border border-border px-4 text-sm text-fg-soft transition-colors hover:border-accent hover:text-fg"
            >
              <Compass aria-hidden="true" className="size-4" />
              Explore other possibilities in your field
            </button>
          ) : null}
        </Panel>
      ) : null}

      {report.quiz.total ? (
        <Panel title={`Scenario review · ${report.quiz.correct} of ${report.quiz.total} correct`}>
          <ul className="flex flex-col gap-3">
            {report.quiz.review.map((q) => (
              <li key={q.prompt} className="flex gap-3 text-sm">
                {q.correct ? (
                  <Check aria-label="Correct" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                ) : (
                  <X aria-label="Incorrect" className="mt-0.5 size-4 shrink-0 text-red-300" />
                )}
                <div className="flex flex-col gap-0.5">
                  <span className="text-fg">{q.prompt}</span>
                  <span className="text-fg-soft">{q.explanation}</span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      <p className="text-xs leading-relaxed text-muted">
        This report is based on your self-assessment and four scenario questions. It is guidance, not a certification or
        a hiring prediction. Explore real role data in{" "}
        <Link href="/industry-insights#roles" className="underline underline-offset-2 hover:text-fg">
          Industry Insights
        </Link>{" "}
        or plan formal study with the{" "}
        <Link href="/entrance-roadmap" className="underline underline-offset-2 hover:text-fg">
          Entrance Roadmap
        </Link>
        .
      </p>
    </article>
  );
}
