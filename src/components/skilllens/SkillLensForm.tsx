"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { matchTrack } from "@/data/careers";
import { Button } from "@/components/ui/Button";
import { SkillAssessment } from "./SkillAssessment";
import { cn } from "@/lib/cn";

export const SKILLLENS_STORAGE_KEY = "coachai:skilllens:input";

const schema = z.object({
  currentRole: z
    .string()
    .trim()
    .min(2, "Enter your current role or field of study.")
    .max(100, "Keep this under 100 characters."),
  targetRole: z
    .string()
    .trim()
    .min(2, "Enter the role you want to work towards.")
    .max(100, "Keep this under 100 characters."),
  skills: z
    .string()
    .max(500, "Keep this under 500 characters.")
    .transform((v) =>
      v
        .split(/[,\n]/)
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .pipe(
      z
        .array(z.string().max(60, "Each skill should be under 60 characters."))
        .min(1, "List at least one skill, separated by commas."),
    ),
});

export type SkillLensInput = z.output<typeof schema>;
type FieldName = keyof SkillLensInput;
type Errors = Partial<Record<FieldName, string>>;

const fields: { name: FieldName; label: string; placeholder: string; multiline?: boolean }[] = [
  { name: "currentRole", label: "Current role or field of study", placeholder: "e.g. B.Sc. Computer Science student" },
  { name: "targetRole", label: "Target role", placeholder: "e.g. UX Designer" },
  { name: "skills", label: "Current skills", placeholder: "Figma, Research, Prototyping…", multiline: true },
];

export function SkillLensForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState<SkillLensInput | null>(null);

  // Restore the last entry from this device without touching React state during render.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    try {
      const raw = window.localStorage.getItem(SKILLLENS_STORAGE_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as Partial<Record<FieldName, unknown>>;
      const parsed = schema.safeParse({
        currentRole: stored.currentRole,
        targetRole: stored.targetRole,
        skills: Array.isArray(stored.skills) ? stored.skills.join(", ") : "",
      });
      if (!parsed.success) return;
      (form.elements.namedItem("currentRole") as HTMLInputElement).value = parsed.data.currentRole;
      (form.elements.namedItem("targetRole") as HTMLInputElement).value = parsed.data.targetRole;
      (form.elements.namedItem("skills") as HTMLTextAreaElement).value = parsed.data.skills.join(", ");
    } catch {
      // Ignore unreadable or blocked storage.
    }
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = schema.safeParse({
      currentRole: String(data.get("currentRole") ?? ""),
      targetRole: String(data.get("targetRole") ?? ""),
      skills: String(data.get("skills") ?? ""),
    });

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as FieldName;
        next[key] ??= issue.message;
      }
      setErrors(next);
      setSaved(null);
      const first = fields.find((f) => next[f.name]);
      if (first) (event.currentTarget.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }

    setErrors({});
    setSaved(result.data);
    try {
      window.localStorage.setItem(SKILLLENS_STORAGE_KEY, JSON.stringify(result.data));
    } catch {
      // Storage may be unavailable (private mode); the form still works for this visit.
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        aria-label="SkillLens skill analysis"
        className="flex flex-col gap-8"
      >
        <div className="flex flex-col gap-7 rounded-[20px] border border-border-soft bg-surface p-6 sm:p-8">
          {fields.map((f) => {
            const id = `skilllens-${f.name}`;
            const errorId = `${id}-error`;
            const error = errors[f.name];
            const inputClass = cn(
              "w-full resize-none border-0 border-b bg-transparent px-1 pt-2 pb-3 text-base text-fg placeholder:text-muted/70 focus:outline-none sm:text-lg",
              error ? "border-red-400" : "border-border-soft focus:border-accent",
            );
            return (
              <div key={f.name} className="flex flex-col gap-1">
                <label htmlFor={id} className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
                  {f.label}
                </label>
                {f.multiline ? (
                  <textarea
                    id={id}
                    name={f.name}
                    rows={2}
                    placeholder={f.placeholder}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : `${id}-hint`}
                    className={inputClass}
                  />
                ) : (
                  <input
                    id={id}
                    name={f.name}
                    type="text"
                    autoComplete="off"
                    placeholder={f.placeholder}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={inputClass}
                  />
                )}
                {f.multiline && !error ? (
                  <p id={`${id}-hint`} className="px-1 pt-1 text-xs text-muted">
                    Separate skills with commas.
                  </p>
                ) : null}
                {error ? (
                  <p id={errorId} className="px-1 pt-1 text-sm text-red-300">
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
        <Button
          type="submit"
          size="lg"
          className="mx-auto h-14 w-full max-w-[320px] text-base shadow-[0_10px_40px_-10px_rgb(129_74_200/0.8)]"
        >
          <span className="inline-flex items-center gap-2">
            <Sparkles aria-hidden="true" className="size-4" />
            Analyze Skills with AI
          </span>
        </Button>
      </form>

      <div role="status" aria-live="polite">
        {saved ? (
          <div className="flex flex-col gap-4 rounded-panel border border-border p-6 glow-corner">
            <p className="flex items-center gap-2 text-lg font-medium">
              <CheckCircle2 aria-hidden="true" className="size-5 text-accent" />
              Your details are ready for analysis
            </p>
            <p className="text-[15px] leading-relaxed text-fg-soft">
              <strong className="font-medium text-fg">{saved.currentRole}</strong> →{" "}
              <strong className="font-medium text-fg">{saved.targetRole}</strong>.{" "}
              {matchTrack(saved.targetRole)
                ? "Next, rate each skill and answer four short scenario questions so SkillLens can analyse your readiness."
                : "Your report will be based on your entered skills and self-reported information."}{" "}
              Your details are saved only in this browser.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Your skills">
              {saved.skills.map((s) => (
                <li key={s} className="rounded-card border border-border bg-surface px-3 py-1 text-sm text-fg-strong">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {saved ? (
        <SkillAssessment
          key={JSON.stringify(saved)}
          input={saved}
          onReset={() => {
            setSaved(null);
            formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            (formRef.current?.elements.namedItem("targetRole") as HTMLInputElement | null)?.focus();
          }}
        />
      ) : null}
    </div>
  );
}
