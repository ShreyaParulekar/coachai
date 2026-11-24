"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { colleges } from "@/data/colleges";
import { exams } from "@/data/exams";

const examName = new Map(exams.map((e) => [e.slug, e.name]));

export function CollegeExplorer() {
  const [query, setQuery] = useState("");
  const [exam, setExam] = useState("All");
  const searchId = useId();
  const examId = useId();

  const examOptions = useMemo(
    () => exams.filter((e) => colleges.some((c) => c.programmes.some((p) => p.exams.includes(e.slug)))),
    [],
  );

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return colleges.filter((c) => {
      if (exam !== "All" && !c.programmes.some((p) => p.exams.includes(exam))) return false;
      if (!q) return true;
      return [c.name, c.shortName, c.city, c.state, ...c.programmes.map((p) => p.name)].some((s) =>
        s.toLowerCase().includes(q),
      );
    });
  }, [query, exam]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 rounded-panel border border-border bg-surface p-4 sm:grid-cols-[1fr_220px_auto] sm:items-center sm:p-5">
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Search colleges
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
            placeholder="Search by college, city or course"
            className="h-11 w-full rounded-card border border-border bg-surface-deep pr-3 pl-9 text-sm text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>
        <div>
          <label htmlFor={examId} className="sr-only">
            Filter by accepted exam
          </label>
          <select
            id={examId}
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            className="h-11 w-full rounded-card border border-border bg-surface-deep px-3 text-sm text-fg focus-visible:outline-2 focus-visible:outline-brand"
          >
            <option value="All">All accepted exams</option>
            {examOptions.map((e) => (
              <option key={e.slug} value={e.slug}>
                Accepts {e.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p role="status" className="text-xs text-muted">
        Showing {list.length} of {colleges.length} colleges
      </p>
      {list.length === 0 ? (
        <div className="rounded-panel border border-dashed border-border p-10 text-center text-sm text-muted">
          No colleges match these filters.
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => {
            const accepted = [...new Set(c.programmes.flatMap((p) => p.exams))];
            return (
              <li key={c.slug} className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-5">
                <div>
                  <h3 className="text-lg font-medium text-fg">{c.shortName}</h3>
                  <p className="text-sm text-muted">
                    {c.city}, {c.state} · {c.type}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5" aria-label="Accepted exams">
                  {accepted.map((a) => (
                    <Link
                      key={a}
                      href={`/entrance-roadmap/exams/${a}`}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-fg-soft hover:text-fg"
                    >
                      {examName.get(a) ?? a}
                    </Link>
                  ))}
                </div>
                <p className="text-sm text-fg-soft">{c.programmes.length} programme groups listed</p>
                <Link
                  href={`/entrance-roadmap/colleges/${c.slug}`}
                  className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-fg hover:underline"
                >
                  Courses and admission <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
