"use client";

import { useMemo } from "react";
import { getRoleContext } from "@/data/skilllens/taxonomy";
import { formatInr, formatUsd } from "@/data/industry";
import { resolveCareerMarket } from "@/data/market/resolver";
import { ROLE_OPTIONS } from "@/data/market/search";
import { RolePicker } from "./RolePicker";

const MAX_COMPARE = 3;

/** Starter suggestions shown when no careers have been added yet. */
const SUGGESTED = ["frontend-developer", "data-scientist", "nurse", "financial-analyst", "journalist", "pilot"];

function fmt(r: { value: number | null; unit: string; n?: number }): string {
  if (r.value === null) return "insufficient sample";
  if (r.unit === "pct") return `${r.value}%`;
  if (r.unit === "USD") return formatUsd(r.value);
  if (r.unit === "INR") return formatInr(r.value);
  if (r.unit === "thousands") return `${(r.value / 1000).toFixed(1)} M`;
  return String(r.value);
}

function CompareTable({ title, note, rows }: { title: string; note?: string; rows: { label: string; cells: (string | null)[] }[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-sm font-medium text-fg">{title}</h4>
      {note ? <p className="text-xs text-muted">{note}</p> : null}
      <div className="overflow-x-auto rounded-card border border-border">
        <table className="w-full min-w-[420px] text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <th scope="row" className="px-3 py-2 text-left font-normal text-muted">{row.label}</th>
                {row.cells.map((c, i) => (
                  <td key={i} className="px-3 py-2 text-right tabular-nums text-fg-soft">
                    {c ?? <span className="text-muted">— no data</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CompareCareers({
  ids,
  onIdsChange,
  onPickExplore,
}: {
  ids: string[];
  onIdsChange: (ids: string[]) => void;
  onPickExplore?: (roleId: string) => void;
}) {
  const markets = useMemo(() => ids.map((id) => resolveCareerMarket(id)), [ids]);
  const titles = ids.map((id) => getRoleContext(id)?.role.title ?? id);
  const suggested = SUGGESTED.map((id) => ROLE_OPTIONS.find((o) => o.id === id)).filter(Boolean) as typeof ROLE_OPTIONS;

  function add(id: string) {
    if (ids.length >= MAX_COMPARE || ids.includes(id)) return;
    onIdsChange([...ids, id]);
  }
  function remove(id: string) {
    onIdsChange(ids.filter((x) => x !== id));
  }

  // Salary: only roles with role-level salary records are comparable.
  const salaryRoles = markets.map((m, i) => ({ m, i })).filter((x) => x.m.salary.state === "role");
  const salaryRows = (() => {
    if (salaryRoles.length < 2) return [];
    const bands = [
      ...new Set(salaryRoles.flatMap((x) => x.m.salary.records.filter((r) => r.currency === "INR").map((r) => r.segment ?? "unspecified"))),
    ];
    return bands.map((band) => ({
      label: band,
      cells: salaryRoles.map(({ m }) => {
        const r = m.salary.records.find((x) => x.currency === "INR" && x.segment === band);
        return r ? `${fmt(r)} (n=${r.n})` : null;
      }),
    }));
  })();

  const skillRows = markets.map((m, i) => {
    const skills = m.skills.state === "role" ? m.skills.records : [];
    const top = [...skills].sort((a, b) => (b.value ?? 0) - (a.value ?? 0)).slice(0, 3);
    return {
      label: titles[i] ?? "",
      cells: [top.length ? top.map((s) => `${s.segment} ${s.value}%`).join(", ") : m.skills.state === "role" ? "no skill items" : "no role-level skill data"],
    };
  });

  const empRows = markets.map((m) => {
    const r = m.employment.records[0];
    return r ? `${fmt(r)} — ${r.segment}` : null;
  });

  const empty = ids.length === 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-medium text-fg">Compare up to {MAX_COMPARE} careers</h3>
        <p className="text-sm text-fg-soft">
          Only metrics measured the same way — same source, geography, period and unit — are compared. Role-specific,
          industry-level and proxy data are never mixed, and missing data stays missing.
        </p>
        <RolePicker mode="search" onPick={add} placeholder="Search a career to add…" />
        {ids.length >= MAX_COMPARE ? <p className="text-xs text-muted">Maximum of {MAX_COMPARE} careers reached.</p> : null}
      </div>

      {/* Slots */}
      <ol className="grid gap-3 sm:grid-cols-3" aria-label="Careers to compare">
        {Array.from({ length: MAX_COMPARE }).map((_, i) => {
          const id = ids[i];
          const opt = id ? ROLE_OPTIONS.find((o) => o.id === id) : undefined;
          return (
            <li key={i} className="flex flex-col gap-2 rounded-panel border border-border bg-surface p-4">
              {id && opt ? (
                <>
                  <p className="text-sm font-medium text-fg">{opt.title}</p>
                  <p className="text-xs text-muted">
                    {opt.industryTitle} · {opt.specTitle}
                    {opt.subTitle ? ` · ${opt.subTitle}` : ""}
                  </p>
                  <div className="mt-auto flex gap-2 pt-2">
                    {onPickExplore ? (
                      <button type="button" onClick={() => onPickExplore(id)} className="text-xs text-accent underline hover:text-fg">
                        View profile
                      </button>
                    ) : null}
                    <button type="button" onClick={() => remove(id)} className="text-xs text-muted underline hover:text-fg">
                      Remove
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted">
                  {i === 0 ? "Slot 1 — your explored career appears here" : `Slot ${i + 1} — add a career to compare`}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {ids.length ? (
        <button type="button" onClick={() => onIdsChange([])} className="self-start text-xs text-muted underline hover:text-fg">
          Clear all
        </button>
      ) : null}

      {empty ? (
        <div className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-5">
          <p className="text-sm text-fg-soft">
            <strong className="text-fg">How to compare:</strong> explore a career first — it becomes slot 1 — then add
            up to two more. Or pick suggestions below.
          </p>
          <div className="flex flex-wrap gap-2">
            {suggested.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => add(o.id)}
                className="rounded-full border border-border px-3 py-1.5 text-sm text-fg-soft hover:border-accent hover:text-fg"
              >
                {o.title}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {ids.length >= 2 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            {salaryRows.length >= 2 ? (
              <CompareTable
                title="Median pay in INR by experience (role-specific)"
                note="Only careers with role-level survey data. n = respondents. SO 2025, May–Jun."
                rows={salaryRows}
              />
            ) : (
              <p className="rounded-card border border-dashed border-border p-4 text-sm text-muted">
                Salary comparison needs two careers with role-specific salary data — currently only surveyed developer
                roles qualify. Industry or proxy figures are never mixed into this comparison.
              </p>
            )}
            <CompareTable
              title="Top skills reported (role-specific only)"
              note="Share of role respondents using each technology — survey usage, not employer demand."
              rows={skillRows}
            />
            {empRows.some(Boolean) ? (
              <CompareTable
                title="Employment context"
                note="ISIC industry-section employment, India 2025 — industry-level figures, not occupational headcounts."
                rows={[{ label: "Employed in ISIC section", cells: empRows }]}
              />
            ) : null}
            <p className="text-xs text-muted">
              Hiring demand, growth rates and occupation-level employment are unavailable for all careers in the
              current dataset and are therefore not compared.
            </p>
          </div>
        </div>
      ) : ids.length === 1 ? (
        <p className="rounded-card border border-dashed border-border p-4 text-sm text-muted">
          One career selected. Add a second career above — or use a suggestion — to see compatible comparisons.
        </p>
      ) : null}
    </div>
  );
}
