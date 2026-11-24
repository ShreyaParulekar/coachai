"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { exams, type Exam } from "@/data/exams";
import { cn } from "@/lib/cn";
import { filterExamsSimple } from "@/lib/entrance/dates";
import { SAVED_EXAMS_KEY, useSavedList } from "@/lib/entrance/useSavedList";
import { NextDate } from "./KeyDates";
import { SaveButton } from "./SaveButton";

const STREAMS = ["All", "Engineering", "Medical", "Design", "Law", "Management", "General"];
const LEVELS = ["All", "UG", "PG"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        active ? "border-brand bg-brand text-fg" : "border-border text-fg-soft hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

function examDate(e: Exam): string {
  return e.dates.find((d) => /examination/i.test(d.label))?.value ?? "Not published";
}

function CompareTable({ list, onRemove }: { list: Exam[]; onRemove: (slug: string) => void }) {
  const rows: { label: string; get: (e: Exam) => React.ReactNode }[] = [
    { label: "Conducted by", get: (e) => e.conductingBody },
    { label: "Level", get: (e) => e.level },
    { label: "Cycle shown", get: (e) => `${e.cycle}${e.cycleStatus === "previous" ? " (latest published)" : ""}` },
    { label: "Leads to", get: (e) => e.leadsTo.join(", ") },
    { label: "Exam date", get: examDate },
    { label: "Mode", get: (e) => e.pattern?.find((p) => /mode|part a/i.test(p.label))?.value ?? "Not verified" },
    { label: "Eligibility", get: (e) => e.eligibility[0] },
    {
      label: "Fee (first category)",
      get: (e) => (e.fees ? `${e.fees[0].amount} · ${e.fees[0].category}` : "Not verified"),
    },
    {
      label: "Official site",
      get: (e) => (
        <a href={e.officialUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {e.officialUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </a>
      ),
    },
  ];
  return (
    <section aria-labelledby="compare-title" className="rounded-panel border border-border bg-surface p-4 sm:p-5">
      <h3 id="compare-title" className="mb-3 text-lg font-medium text-fg">
        Comparing {list.length} exams
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th scope="col" className="w-40 p-2 text-xs font-medium text-muted">
                <span className="sr-only">Attribute</span>
              </th>
              {list.map((e) => (
                <th key={e.slug} scope="col" className="p-2 align-top font-medium text-fg">
                  <span className="flex items-start justify-between gap-2">
                    {e.name}
                    <button
                      type="button"
                      onClick={() => onRemove(e.slug)}
                      className="rounded p-0.5 text-muted hover:text-fg"
                      aria-label={`Remove ${e.name} from comparison`}
                    >
                      <X aria-hidden="true" className="size-4" />
                    </button>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-border">
                <th scope="row" className="p-2 align-top text-xs font-medium text-muted">
                  {r.label}
                </th>
                {list.map((e) => (
                  <td key={e.slug} className="p-2 align-top text-fg-soft">
                    {r.get(e)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const MAX_COMPARE = 3;

export function ExamExplorer() {
  const [query, setQuery] = useState("");
  const [stream, setStream] = useState("All");
  const [level, setLevel] = useState("All");
  const [compare, setCompare] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const { items: savedIds } = useSavedList(SAVED_EXAMS_KEY);
  const searchId = useId();

  const list = useMemo(() => {
    const filtered = filterExamsSimple(exams, query, stream, level);
    return savedOnly ? filtered.filter((e) => savedIds.includes(e.slug)) : filtered;
  }, [query, stream, level, savedOnly, savedIds]);
  const compareList = compare.map((s) => exams.find((e) => e.slug === s)).filter((e): e is Exam => Boolean(e));
  const filtersActive = query !== "" || stream !== "All" || level !== "All";

  function toggleCompare(slug: string) {
    setCompare((c) => {
      if (c.includes(slug)) return c.filter((x) => x !== slug);
      if (c.length >= MAX_COMPARE) return c;
      return [...c, slug];
    });
  }

  function reset() {
    setQuery("");
    setStream("All");
    setLevel("All");
    setSavedOnly(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-panel border border-border bg-surface p-4 sm:p-5">
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Search exams
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by exam, course or conducting body (e.g. B.Des, NTA)"
            className="h-11 w-full rounded-card border border-border bg-surface-deep pr-3 pl-9 text-sm text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by stream" className="flex flex-wrap gap-2">
            {STREAMS.map((s) => (
              <Chip key={s} active={stream === s} onClick={() => setStream(s)}>
                {s}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip active={savedOnly} onClick={() => setSavedOnly((v) => !v)}>
              Saved ({savedIds.length})
            </Chip>
            <div role="group" aria-label="Filter by level" className="flex gap-2">
              {LEVELS.map((l) => (
                <Chip key={l} active={level === l} onClick={() => setLevel(l)}>
                  {l === "All" ? "UG + PG" : l}
                </Chip>
              ))}
            </div>
          </div>
        </div>
        <p role="status" className="text-xs text-muted">
          Showing {list.length} of {exams.length} exams
          {compare.length > 0 ? ` · ${compare.length}/${MAX_COMPARE} selected to compare` : ""}
        </p>
        {savedOnly ? <span className="sr-only">Showing saved exams only</span> : null}
      </div>

      {compareList.length >= 2 ? (
        <CompareTable list={compareList} onRemove={toggleCompare} />
      ) : compareList.length === 1 ? (
        <p className="rounded-card border border-dashed border-border p-3 text-sm text-muted">
          Select one more exam to see a side-by-side comparison.
        </p>
      ) : null}

      {list.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-panel border border-dashed border-border p-10 text-center">
          <p className="text-fg">
            {savedOnly && savedIds.length === 0 ? "No saved exams yet." : "No exams match these filters."}
          </p>
          <p className="text-sm text-muted">
            {savedOnly && savedIds.length === 0 ? "Tap Save on any exam to keep it here." : "Try adjusting your search or filters."}
          </p>
          {savedOnly && savedIds.length === 0 ? (
            <button type="button" onClick={() => setSavedOnly(false)} className="text-sm font-medium text-fg underline underline-offset-2">
              Show all exams
            </button>
          ) : filtersActive ? (
            <button type="button" onClick={reset} className="text-sm font-medium text-fg underline underline-offset-2">
              Clear all filters
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((e) => {
            const comparing = compare.includes(e.slug);
            return (
              <li key={e.slug} className="flex flex-col gap-4 rounded-panel border border-border bg-surface p-5">
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-medium tracking-wide text-muted uppercase">
                    {e.streams.join(" · ")} · {e.level}
                  </p>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-fg">{e.name}</h3>
                  <p className="text-sm text-fg-soft">{e.conductingBody}</p>
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed text-fg-soft">{e.summary}</p>
                <div className="flex flex-col gap-1 text-xs">
                  <span className="text-muted">Next key date</span>
                  <NextDate exam={e} />
                </div>
                {e.cycleStatus === "previous" ? (
                  <p className="rounded-card border border-border bg-surface-deep px-3 py-2 text-xs text-muted">
                    Showing the {e.cycle} cycle. The next notification has not been published.
                  </p>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <SaveButton storageKey={SAVED_EXAMS_KEY} id={e.slug} label={e.name} />
                    <label className="flex items-center gap-2 text-sm text-fg-soft">
                      <input
                        type="checkbox"
                        checked={comparing}
                        disabled={!comparing && compare.length >= MAX_COMPARE}
                        onChange={() => toggleCompare(e.slug)}
                        className="size-4 accent-[var(--color-brand)]"
                      />
                      Compare
                    </label>
                  </div>
                  <Link
                    href={`/entrance-roadmap/exams/${e.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-fg hover:underline"
                  >
                    View details <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
