"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { getTrack, matchListedSkills, matchTrack, type CareerTrack } from "@/data/careers";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { AlternativesResult } from "@/lib/skilllens/alternatives";
import { RATING_LABELS, type Answers, type Ratings, type SkillLensReport as Report } from "@/lib/skilllens/score";
import { CareerPicker } from "./CareerPicker";
import type { SkillLensInput } from "./SkillLensForm";
import { SkillLensReport } from "./SkillLensReport";

export const SKILLLENS_REPORT_KEY = "coachai:skilllens:report";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; report: Report; aiConfigured: boolean };

function initialRatings(track: CareerTrack | undefined, listed: string[]): Ratings {
  if (!track) return {};
  const known = new Set(matchListedSkills(track, listed));
  return Object.fromEntries(track.skills.map((s) => [s.id, known.has(s.id) ? 2 : 0]));
}

const labelClass = "text-xs font-semibold tracking-[0.12em] text-accent uppercase";

type AlternativesStatus =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; result: AlternativesResult };

export function SkillAssessment({ input, onReset }: { input: SkillLensInput; onReset?: () => void }) {
  const [trackId, setTrackId] = useState(() => matchTrack(input.targetRole)?.id ?? "");
  const [customCareer, setCustomCareer] = useState("");
  const [pickerQuery, setPickerQuery] = useState<{ text: string; hasResults: boolean } | null>(null);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [assessmentMode, setAssessmentMode] = useState<"guided" | "self-reported">("guided");
  const [reportData, setReportData] = useState<Report | null>(null);
  const [alternatives, setAlternatives] = useState<AlternativesStatus>({ kind: "idle" });
  const track = getTrack(trackId);
  const [ratings, setRatings] = useState<Ratings>(() => initialRatings(track, input.skills));
  const [answers, setAnswers] = useState<Answers>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const reportRef = useRef<HTMLDivElement>(null);
  const customInputId = useId();
  const matched = matchTrack(input.targetRole);
  // Manual custom entry is only offered when no custom action is already pending:
  // neither an unmatched picker query nor an unresolved typed target role.
  const hasUnmatchedTarget = !matched && input.targetRole.trim().length > 0;
  const showManualCustomEntry =
    !showCustomInput &&
    !track &&
    trackId !== "custom" &&
    !(pickerQuery && pickerQuery.text.trim().length >= 2 && !pickerQuery.hasResults) &&
    !hasUnmatchedTarget;

  function chooseTrack(id: string) {
    setTrackId(id);
    setShowCustomInput(false);
    setCustomCareer("");
    setRatings(initialRatings(getTrack(id), input.skills));
    setAnswers({});
    setMissing([]);
    setStatus({ kind: "idle" });
    setAlternatives({ kind: "idle" });
    setReportData(null);
  }

  function handleCustomCareer() {
    if (customCareer.trim()) confirmCustom(customCareer.trim());
  }

  /** Confirm an unlisted typed title as a custom-career assessment. */
  function confirmCustom(title: string) {
    setCustomCareer(title);
    setTrackId("custom");
    setShowCustomInput(false);
    setAssessmentMode("self-reported");
    setRatings({});
    setAnswers({});
    setMissing([]);
    setStatus({ kind: "idle" });
    setAlternatives({ kind: "idle" });
    setReportData(null);
  }

  /** Return to the picker to change or clear the confirmed custom career. */
  function editCustom() {
    setTrackId("");
    setCustomCareer("");
    setShowCustomInput(true);
    setRatings({});
    setAnswers({});
    setMissing([]);
    setStatus({ kind: "idle" });
    setAlternatives({ kind: "idle" });
    setReportData(null);
  }

  async function exploreAlternatives() {
    const report = reportData ?? (status.kind === "done" ? status.report : null);
    const actualTrackId = trackId === "custom" ? customCareer : track?.id;
    if (!report || !actualTrackId || trackId === "custom") return;
    setAlternatives({ kind: "loading" });
    try {
      const res = await fetch("/api/skilllens/alternatives", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          trackId: actualTrackId,
          currentRole: input.currentRole,
          readiness: report.readiness,
          bandLabel: report.bandLabel,
          strengths: report.strengths.map((s) => s.name),
          gaps: report.gaps.map((g) => g.name),
        }),
      });
      const data = (await res.json().catch(() => null)) as AlternativesResult & { error?: string } | null;
      if (!res.ok || !data?.alternatives) {
        setAlternatives({
          kind: "error",
          message: data?.error ?? "Could not load alternatives. Please try again.",
        });
        return;
      }
      setAlternatives({ kind: "done", result: data });
    } catch {
      setAlternatives({ kind: "error", message: "Could not reach SkillLens. Check your connection and try again." });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!track && trackId !== "custom") return;

    // For self-reported mode, skip scenario validation
    if (assessmentMode === "guided" && track) {
      const unanswered = track.questions.filter((q) => !(q.id in answers)).map((q) => q.id);
      setMissing(unanswered);
      if (unanswered.length) {
        document.getElementById(`q-${unanswered[0]}`)?.focus();
        return;
      }
    }

    setStatus({ kind: "loading" });
    try {
      const actualTrackId = trackId === "custom" ? customCareer : track?.id;
      const res = await fetch("/api/skilllens/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          currentRole: input.currentRole,
          trackId: actualTrackId || "",
          ratings,
          answers: assessmentMode === "guided" ? answers : {},
          mode: assessmentMode,
          isCustom: trackId === "custom",
          skills: input.skills,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        report?: Report;
        aiConfigured?: boolean;
        error?: string;
      } | null;
      if (!res.ok || !data?.report) {
        setStatus({
          kind: "error",
          message: data?.error ?? "SkillLens could not analyse your answers. Please try again.",
        });
        return;
      }
      setStatus({ kind: "done", report: data.report, aiConfigured: Boolean(data.aiConfigured) });
      setReportData(data.report);
      try {
        window.localStorage.setItem(SKILLLENS_REPORT_KEY, JSON.stringify({ input, report: data.report }));
      } catch {
        // Storage may be unavailable; the report is still shown.
      }
      requestAnimationFrame(() => reportRef.current?.focus());
    } catch {
      setStatus({ kind: "error", message: "Could not reach SkillLens. Check your connection and try again." });
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <form noValidate onSubmit={onSubmit} aria-label="SkillLens assessment" className="flex flex-col gap-8">
        <div className="flex flex-col gap-3 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
          <p className={labelClass}>Career path to assess</p>
          <CareerPicker
            value={trackId === "custom" ? "" : trackId}
            onChange={chooseTrack}
            onAssessCustom={(title) => {
              setCustomCareer(title);
              setShowCustomInput(true);
            }}
            onQueryChange={(q, hasResults) => setPickerQuery({ text: q, hasResults })}
          />
          <p className="text-sm text-muted">
            {trackId === "custom" ? (
              <>Assessing your custom career path{customCareer ? `: “${customCareer}”` : ""}. Self-reported mode is available below.</>
            ) : track ? (
              <>
                {matched && matched.id === track.id
                  ? `We matched "${input.targetRole}" to ${matched.title}.`
                  : `Assessing ${track.title}.`}{" "}
                Change it if another path fits better.
              </>
            ) : (
              <>
                SkillLens does not have a verified path for &ldquo;{input.targetRole}&rdquo; yet.{" "}
                {input.targetRole.trim() ? (
                  <button
                    type="button"
                    onClick={() => confirmCustom(input.targetRole.trim())}
                    className="text-accent underline underline-offset-2 hover:text-fg"
                  >
                    Assess &ldquo;{input.targetRole.trim()}&rdquo; as a custom career
                  </button>
                ) : (
                  "Choose a listed role or enter a custom career."
                )}
              </>
            )}
          </p>
          {trackId === "custom" ? (
            <div className="flex items-center gap-2 rounded-card border border-accent/40 bg-brand/10 px-3 py-2">
              <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-accent uppercase">
                Custom career
              </span>
              <span className="text-sm font-medium text-fg">{customCareer}</span>
              <button
                type="button"
                onClick={editCustom}
                className="ml-auto text-sm text-accent underline underline-offset-2 hover:text-fg"
              >
                Change
              </button>
            </div>
          ) : null}
          {!showCustomInput ? (
            showManualCustomEntry ? (
              <button
                type="button"
                onClick={() => setShowCustomInput(true)}
                className="text-sm text-accent underline underline-offset-2 hover:text-fg"
              >
                Or enter a custom career not listed above
              </button>
            ) : null
          ) : (
            <div className="flex flex-col gap-2">
              <label htmlFor={customInputId} className="text-sm text-fg-soft">
                Custom career
              </label>
              <div className="flex gap-2">
                <input
                  id={customInputId}
                  type="text"
                  value={customCareer}
                  onChange={(e) => setCustomCareer(e.target.value)}
                  placeholder="e.g. Environmental Scientist"
                  className="flex-1 h-11 rounded-card border border-border bg-surface-deep px-3 text-sm text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                />
                <button
                  type="button"
                  onClick={handleCustomCareer}
                  disabled={!customCareer.trim()}
                  className="h-11 rounded-card border border-brand bg-brand px-4 text-sm text-fg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Use
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomCareer("");
                  }}
                  className="h-11 rounded-card border border-border px-4 text-sm text-fg-soft hover:text-fg"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {track ? <p className="text-[15px] leading-relaxed text-fg-soft">{track.summary}</p> : null}
        </div>

        {track || trackId === "custom" ? (
          <>
            <div className="flex flex-col gap-3 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
              <label className={labelClass}>Assessment mode</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                <label
                  className={cn(
                    "flex items-start gap-3 rounded-card border border-border p-4 hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-brand/10",
                    trackId === "custom" ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                  )}
                >
                  <input
                    type="radio"
                    name="assessment-mode"
                    value="guided"
                    checked={assessmentMode === "guided"}
                    disabled={trackId === "custom"}
                    onChange={() => setAssessmentMode("guided")}
                    className="mt-1 size-4 accent-[var(--color-accent)]"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-fg">Take a Guided Assessment</span>
                    <span className="text-sm text-fg-soft">
                      Rate your skills and answer scenario questions for a comprehensive evaluation.
                    </span>
                  </div>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-card border border-border p-4 hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-brand/10">
                  <input
                    type="radio"
                    name="assessment-mode"
                    value="self-reported"
                    checked={assessmentMode === "self-reported"}
                    onChange={() => setAssessmentMode("self-reported")}
                    className="mt-1 size-4 accent-[var(--color-accent)]"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-fg">Use My Entered Skills Only</span>
                    <span className="text-sm text-fg-soft">
                      Skip scenario questions. Report based on self-reported skill ratings only.
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </>
        ) : null}

        {trackId === "custom" && !track ? (
          <div className="flex flex-col gap-5 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <h3 className={labelClass}>Your entered skills</h3>
              <p className="text-sm text-muted">
                Your details are ready for analysis. Your report will be based on your entered skills and
                self-reported information.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Your skills">
              {input.skills.map((s) => (
                <li key={s} className="rounded-card border border-border bg-surface-deep px-3 py-1 text-sm text-fg-strong">
                  {s}
                </li>
              ))}
            </ul>
            <Button
              type="submit"
              size="lg"
              rolling={false}
              disabled={status.kind === "loading"}
              className="mx-auto h-14 w-full max-w-[320px] text-base shadow-[0_10px_40px_-10px_rgb(129_74_200/0.8)]"
            >
              {status.kind === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
                  Analysing your skills…
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Sparkles aria-hidden="true" className="size-4" />
                  Analyse My Skills
                </span>
              )}
            </Button>
          </div>
        ) : null}

        {track ? (
          <>
            <div className="flex flex-col gap-5 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
              <div className="flex flex-col gap-1">
                <h3 className={labelClass}>Step 1 · Rate your skills</h3>
                <p className="text-sm text-muted">
                  Skills you listed are pre-filled as &ldquo;Working knowledge&rdquo;. Adjust each one honestly.
                </p>
              </div>
              <ul className="flex flex-col divide-y divide-border">
                {track.skills.map((s) => (
                  <li key={s.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
                    <span id={`skill-${s.id}`} className="flex items-center gap-2 text-[15px] text-fg">
                      {s.name}
                      {s.weight === 3 ? (
                        <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted">
                          Core
                        </span>
                      ) : null}
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby={`skill-${s.id}`}
                      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {RATING_LABELS.map((label, value) => (
                        <label
                          key={label}
                          className="cursor-pointer rounded-card border border-border px-3 py-2 text-center text-sm text-fg-soft transition-colors hover:text-fg has-[:checked]:border-accent has-[:checked]:bg-brand/25 has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
                        >
                          <input
                            type="radio"
                            name={`rating-${s.id}`}
                            value={value}
                            checked={ratings[s.id] === value}
                            onChange={() => setRatings((r) => ({ ...r, [s.id]: value }))}
                            className="sr-only"
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {assessmentMode === "guided" ? (
              <div className="flex flex-col gap-6 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
                <div className="flex flex-col gap-1">
                  <h3 className={labelClass}>Step 2 · Scenario questions</h3>
                  <p className="text-sm text-muted">Four short questions check how you would apply key skills.</p>
                </div>
                {track.questions.map((q, i) => {
                  const invalid = missing.includes(q.id);
                  return (
                    <fieldset
                      key={q.id}
                      id={`q-${q.id}`}
                      tabIndex={-1}
                      aria-describedby={invalid ? `q-${q.id}-error` : undefined}
                      className="flex flex-col gap-2 focus:outline-none"
                    >
                      <legend className="mb-2 text-[15px] leading-snug text-fg">
                        {i + 1}. {q.prompt}
                      </legend>
                      {q.options.map((opt, value) => (
                        <label
                          key={opt}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-card border px-3 py-2.5 text-sm text-fg-soft transition-colors has-[:checked]:border-accent has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                            invalid ? "border-red-400/60" : "border-border",
                          )}
                        >
                          <input
                            type="radio"
                            name={`answer-${q.id}`}
                            value={value}
                            checked={answers[q.id] === value}
                            onChange={() => {
                              setAnswers((a) => ({ ...a, [q.id]: value }));
                              setMissing((m) => m.filter((x) => x !== q.id));
                            }}
                            className="mt-0.5 size-4 accent-[var(--color-accent)]"
                          />
                          {opt}
                        </label>
                      ))}
                      {invalid ? (
                        <p id={`q-${q.id}-error`} className="text-sm text-red-300">
                          Choose an answer to continue.
                        </p>
                      ) : null}
                    </fieldset>
                  );
                })}
              </div>
            ) : null}

            <Button
              type="submit"
              size="lg"
              rolling={false}
              disabled={status.kind === "loading"}
              className="mx-auto h-14 w-full max-w-[320px] text-base shadow-[0_10px_40px_-10px_rgb(129_74_200/0.8)]"
            >
              {status.kind === "loading" ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
                  Analysing your skills…
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Sparkles aria-hidden="true" className="size-4" />
                  Generate my report
                </span>
              )}
            </Button>
          </>
        ) : null}
      </form>

      <div role="status" aria-live="polite" className="empty:hidden">
        {status.kind === "error" ? (
          <p className="rounded-card border border-red-400/50 bg-red-500/10 p-4 text-sm text-red-200">
            {status.message}
          </p>
        ) : null}
        {status.kind === "done" ? <span className="sr-only">Your SkillLens report is ready.</span> : null}
      </div>

      {status.kind === "done" ? (
        <div ref={reportRef} tabIndex={-1} className="focus:outline-none">
          <SkillLensReport
            report={reportData || status.report}
            aiConfigured={status.aiConfigured}
            onReset={onReset}
            onExploreAlternatives={trackId !== "custom" ? exploreAlternatives : undefined}
            alternatives={alternatives}
            onSelectAlternative={chooseTrack}
          />
        </div>
      ) : null}
    </div>
  );
}
