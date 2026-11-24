"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { ChartSkeleton } from "./ChartCard";
import { getTrack } from "@/data/careers";
import { getRoleContext } from "@/data/skilllens/taxonomy";
import { formatInr, formatUsd } from "@/data/industry";
import { INDUSTRY_ISIC, ROLE_MAPPINGS } from "@/data/market/mappings";
import { resolveCareerMarket } from "@/data/market/resolver";
import { employmentForIsic } from "@/data/market/metrics";
import { iloEmployment } from "@/data/market/metrics";
import type { CareerMarket, MetricRecord, ResolvedMetric } from "@/data/market/types";
const SalaryDumbbellChart = dynamic(() => import("./charts").then((m) => m.SalaryDumbbellChart), { ssr: false, loading: () => <ChartSkeleton /> });
const SkillsBubbleChart = dynamic(() => import("./charts").then((m) => m.SkillsBubbleChart), { ssr: false, loading: () => <ChartSkeleton /> });
const SkillsParetoChart = dynamic(() => import("./charts").then((m) => m.SkillsParetoChart), { ssr: false, loading: () => <ChartSkeleton /> });
const DesiredVsUsedChart = dynamic(() => import("./charts").then((m) => m.DesiredVsUsedChart), { ssr: false, loading: () => <ChartSkeleton /> });
const SalaryBoxPlotChart = dynamic(() => import("./charts").then((m) => m.SalaryBoxPlotChart), { ssr: false, loading: () => <ChartSkeleton /> });
import { SourceList } from "@/components/data/SourceList";
import { getSources } from "@/data/sources";

const STATE_LABEL: Record<string, string> = {
  role: "Role-specific data",
  industry: "Industry-level data",
  proxy: "Related proxy data",
  occupation: "Occupational-group data",
  none: "No reliable data",
  insufficient: "Insufficient sample",
};

function StateNote({ m }: { m: ResolvedMetric }) {
  if (m.state === "none")
    return (
      <p className="rounded-card border border-dashed border-border p-4 text-sm text-muted" role="note">
        {m.note ?? "No reliable data available."}
      </p>
    );
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-medium tracking-wide text-muted uppercase">
        {STATE_LABEL[m.state] ?? m.state}
        {m.state !== "role" && m.note ? " — labelled, not role-specific" : ""}
      </p>
      {m.note && m.state !== "role" ? <p className="text-xs text-muted">{m.note}</p> : null}
    </div>
  );
}

function fmtValue(r: MetricRecord): string {
  if (r.value === null) return "insufficient sample";
  if (r.unit === "pct") return `${r.value}%`;
  if (r.unit === "USD") return formatUsd(r.value);
  if (r.unit === "INR") return formatInr(r.value);
  if (r.unit === "thousands") return `${(r.value / 1000).toFixed(1)} M`;
  return String(r.value);
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-4 sm:p-5">
      <h3 className="text-base font-medium text-fg">{title}</h3>
      {children}
    </section>
  );
}

function SalarySection({ m }: { m: ResolvedMetric }) {
  const usd = m.records.filter((r) => r.unit === "USD");
  const inr = m.records.filter((r) => r.unit === "INR");
  return (
    <Panel title="Salary & compensation">
      <StateNote m={m} />
      {usd.length ? (
        <ul className="flex flex-col gap-1.5" aria-label="Median pay, India vs rest of world">
          {[...new Set(usd.map((r) => r.segment))].map((seg) => {
            const inR = usd.find((r) => r.geo === "IN" && r.segment === seg);
            const rowR = usd.find((r) => r.geo === "ROW" && r.segment === seg);
            return (
              <li key={seg} className="flex justify-between gap-2 text-sm">
                <span className="text-fg-strong">{seg}</span>
                <span className="text-fg-soft tabular-nums">
                  India {inR ? fmtValue(inR) : "—"} <span className="text-muted">(n={inR?.n ?? 0})</span> · ROW{" "}
                  {rowR ? fmtValue(rowR) : "—"} <span className="text-muted">(n={rowR?.n ?? 0})</span>
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
      {inr.length ? (
        <ul className="flex flex-col gap-1.5" aria-label="Median pay in INR by experience">
          {inr.map((r) => (
            <li key={r.id} className="flex justify-between gap-2 text-sm">
              <span className="text-fg-strong">{r.segment}</span>
              <span className="text-fg-soft tabular-nums">
                {fmtValue(r)} <span className="text-muted">(n={r.n})</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {m.records[0] ? (
        <p className="text-xs text-muted">
          Period {m.records[0].period} · Source: Stack Overflow Developer Survey 2025 · Self-reported pay.
        </p>
      ) : null}
    </Panel>
  );
}

function EmploymentSection({ m }: { m: ResolvedMetric }) {
  const r = m.records[0];
  const total = iloEmployment.total;
  return (
    <Panel title="Employment (India)">
      <StateNote m={m} />
      {r ? (
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-card border border-border bg-surface-deep p-3">
            <dt className="text-xs text-muted">Employed, {r.period}</dt>
            <dd className="text-xl font-medium text-fg tabular-nums">{(r.value! / 1000).toFixed(1)} million</dd>
          </div>
          <div className="rounded-card border border-border bg-surface-deep p-3">
            <dt className="text-xs text-muted">Share of all employment</dt>
            <dd className="text-xl font-medium text-fg tabular-nums">
              {r.unit === "thousands" ? `${((r.value! / total) * 100).toFixed(1)}%` : "—"}
            </dd>
          </div>
        </dl>
      ) : null}
      {r ? <p className="text-xs text-muted">Classification: ISIC Rev.4 section {r.isic4}. Industry-level, not occupational.</p> : null}
    </Panel>
  );
}

function ListSection({ title, m, empty }: { title: string; m: ResolvedMetric; empty?: string }) {
  const items = [...m.records].sort((a, b) => (b.value ?? 0) - (a.value ?? 0)).slice(0, 8);
  return (
    <Panel title={title}>
      <StateNote m={m} />
      {items.length ? (
        <ul className="flex flex-col gap-1.5" aria-label={title}>
          {items.map((r) => (
            <li key={r.id} className="flex justify-between gap-2 text-sm">
              <span className="text-fg-strong">{r.segment}</span>
              <span className="text-fg-soft tabular-nums">
                {fmtValue(r)}
                {r.n !== undefined ? <span className="text-muted"> (n={r.n})</span> : null}
              </span>
            </li>
          ))}
        </ul>
      ) : empty ? (
        <p className="text-sm text-muted">{empty}</p>
      ) : null}
    </Panel>
  );
}

const EMPTY_OCCUPATION: ResolvedMetric = { kind: "employment", state: "none", records: [] };

export function CareerIntelligence({ roleId }: { roleId: string }) {
  const ctx = getRoleContext(roleId);
  const staticMarket = useMemo(() => resolveCareerMarket(roleId), [roleId]);
  const [remote, setRemote] = useState<CareerMarket | null>(null);
  const [remoteOrigin, setRemoteOrigin] = useState<"supabase" | "bundled" | null>(null);
  // Prefer Supabase-backed resolution when available; fall back to bundled data.
  useEffect(() => {
    let live = true;
    fetch(`/api/industry-insights/market?role=${encodeURIComponent(roleId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (live && j?.market) {
          setRemote(j.market as CareerMarket);
          setRemoteOrigin(j.origin === "supabase" ? "supabase" : "bundled");
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [roleId]);
  const market = remote ?? staticMarket;
  const occupation = market.occupation ?? EMPTY_OCCUPATION;
  const mapping = ROLE_MAPPINGS[roleId];
  const isic = ctx ? INDUSTRY_ISIC[ctx.industry.id] : undefined;
  const empRecord = isic ? employmentForIsic(isic)[0] : undefined;

  if (!ctx) return <p className="text-sm text-muted">Unknown career.</p>;

  const sourceIds = [...new Set(market.salary.records.concat(market.skills.records, market.education.records, market.experience.records, market.employment.records, occupation.records).map((r) => r.sourceId))] as ("so-2025" | "ilostat-plfs" | "ilostat-occupation" | "worldbank-services" | "worldbank-unemployment" | "esco-classification")[];

  return (
    <div className="flex flex-col gap-6" aria-live="polite">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">
          {ctx.industry.title} · {ctx.spec.title}
          {ctx.sub ? ` · ${ctx.sub.title}` : ""}
        </p>
        <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg sm:text-3xl">{ctx.role.title}</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-fg-soft">{ctx.role.summary}</p>
        <p className="text-xs text-muted">
          Market-data status: <strong className="text-fg-soft">{STATE_LABEL[market.availability]}</strong>
          {" · "}
          {remoteOrigin === "supabase" ? "Live data · Supabase" : remote ? "Bundled snapshot" : "Bundled snapshot (market API unavailable)"}
          {mapping.confidence !== "unmapped" ? ` · occupational mapping confidence: ${mapping.confidence}` : ""}
        </p>
      </div>

      {/* Editorial career profile — SkillLens guidance, NOT market statistics */}
      {(() => {
        const track = getTrack(roleId);
        if (!track) return null;
        const core = track.skills.filter((s) => s.weight >= 2).slice(0, 10);
        const useful = track.skills.filter((s) => s.weight === 1).slice(0, 6);
        return (
          <section className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-4 sm:p-5" aria-label="Career profile">
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-medium text-fg">Career profile</h3>
              <p className="text-xs text-muted">
                Editorial guidance from the SkillLens career track — skills, tools and project ideas. This is not labour-market
                data; market statistics appear in the sections below.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-sm font-medium text-fg-soft">Core skills &amp; tools</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {core.map((s) => (
                    <li key={s.id} className="rounded-full border border-border bg-surface-deep px-2.5 py-1 text-xs text-fg-soft" title={s.why}>
                      {s.name}
                    </li>
                  ))}
                  {useful.map((s) => (
                    <li key={s.id} className="rounded-full border border-dashed border-border px-2.5 py-1 text-xs text-muted" title={s.why}>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-fg-soft">Sample projects</h4>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {track.projects.slice(0, 3).map((p) => (
                    <li key={p.title} className="text-sm text-fg-soft">
                      <span className="text-fg">{p.title}</span>{" "}
                      <span className="text-xs text-muted">({p.level})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })()}

      <div className="grid gap-4 md:grid-cols-2">
        <SalarySection m={market.salary} />
        <EmploymentSection m={market.employment} />
        <Panel title="Occupation group employment (India)">
          <StateNote m={occupation} />
          {occupation.records.length ? (
            <>
              <ul className="flex flex-col gap-1.5" aria-label="Employment by year">
                {occupation.records.map((r) => (
                  <li key={r.id} className="flex justify-between gap-2 text-sm">
                    <span className="text-fg-strong">{r.period}</span>
                    <span className="text-fg-soft tabular-nums">
                      {(r.value! / 1000).toFixed(1)} million <span className="text-muted">(thousands: {Math.round(r.value!).toLocaleString("en-IN")})</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted">
                ISCO-08 major group, all persons, annual ILO estimates — occupational-group level, not this role specifically.
              </p>
            </>
          ) : null}
        </Panel>
        <ListSection
          title="Skills & technologies"
          m={market.skills}
          empty="No skill data for this career."
        />
        <ListSection
          title="Education reported"
          m={market.education}
          empty="No education survey data for this career. Editorial education guidance lives in SkillLens, not here."
        />
        <Panel title="Experience-level pay (India)">
          <StateNote m={market.experience} />
          {market.experience.records.length ? (
            <ul className="flex flex-col gap-1.5">
              {market.experience.records.map((r) => (
                <li key={r.id} className="flex justify-between gap-2 text-sm">
                  <span className="text-fg-strong">{r.segment}</span>
                  <span className="text-fg-soft tabular-nums">
                    {fmtValue(r)} <span className="text-muted">(n={r.n})</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </Panel>
        <Panel title="Global market position">
          {market.salary.records.some((r) => r.geo === "ROW") ? (
            <>
              <p className="text-sm text-fg-soft">
                Rest-of-world medians (excluding India) are shown in Salary &amp; compensation above — USD, same
                survey, same experience bands.
              </p>
              <StateNote m={{ ...market.salary, state: "role", note: undefined }} />
            </>
          ) : (
            <p className="text-sm text-muted">
              No global comparison exists for this career — global figures are only published for surveyed developer
              roles.
            </p>
          )}
        </Panel>
      </div>

      {/* Technology workforce survey — only for careers covered by the SO 2025 developer cohort */}
      {(() => {
        const soRecords = [market.salary, market.skills, market.education, market.experience]
          .flatMap((s) => s.records)
          .filter((r) => r.sourceId === "so-2025");
        if (!soRecords.length) return null;
        // The dumbbell only has role-level rows for careers mapped to an SO
        // DevType — otherwise it would show every surveyed role's pay, which
        // is cohort data, not this career's compensation.
        const hasRoleSalary = market.salary.records.some((r) => r.roleId === roleId && r.unit === "USD");
        return (
          <section className="flex flex-col gap-3 rounded-panel border border-border bg-surface p-4 sm:p-5" aria-label="Technology workforce survey">
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-medium text-fg">Technology workforce survey</h3>
              <p className="text-xs text-muted">
                Stack Overflow Developer Survey 2025 cohort — self-selected software professionals, single-year snapshot.
                Cohort-level charts describe all surveyed developers; the salary dumbbell highlights this role where it exists.
                Not employer demand and not all-industry data.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {hasRoleSalary ? (
                <figure className="flex min-w-0 flex-col gap-2">
                  <h4 className="text-sm font-medium text-fg-soft">This role: India vs rest-of-world median pay</h4>
                  <div className="h-[280px]"><SalaryDumbbellChart roleId={roleId} /></div>
                </figure>
              ) : (
                <figure className="flex min-w-0 flex-col gap-2">
                  <h4 className="text-sm font-medium text-fg-soft">Role-specific pay comparison</h4>
                  <p className="flex h-[280px] items-center justify-center rounded-card border border-dashed border-border p-4 text-center text-xs text-muted">
                    No role-level salary rows exist for this career in the survey — cohort pay figures are not shown as this role&apos;s compensation.
                  </p>
                </figure>
              )}
              <figure className="flex min-w-0 flex-col gap-2">
                <h4 className="text-sm font-medium text-fg-soft">Technology usage (all surveyed developers)</h4>
                <div className="h-[280px]"><SkillsBubbleChart /></div>
              </figure>
              <figure className="flex min-w-0 flex-col gap-2">
                <h4 className="text-sm font-medium text-fg-soft">Most used languages</h4>
                <div className="h-[280px]"><SkillsParetoChart /></div>
              </figure>
              <figure className="flex min-w-0 flex-col gap-2">
                <h4 className="text-sm font-medium text-fg-soft">Want to use vs currently use</h4>
                <div className="h-[280px]"><DesiredVsUsedChart /></div>
              </figure>
            </div>
            <figure className="flex min-w-0 flex-col gap-2">
              <h4 className="text-sm font-medium text-fg-soft">Salary distribution (INR-paid cohort)</h4>
              <div className="h-[300px]"><SalaryBoxPlotChart /></div>
            </figure>
          </section>
        );
      })()}

      <Panel title="Data sources & limitations">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-fg-soft">
          <li>Survey data covers self-selected developers only — not the whole labour market.</li>
          <li>Industry-level employment is an ISIC classification, not an occupational headcount.</li>
          <li>Technology usage is not employer hiring demand.</li>
          <li>Missing data is shown as missing — never estimated.</li>
        </ul>
        <SourceList sources={getSources(sourceIds.length ? sourceIds : ["so-2025", "ilostat-plfs"])} />
        {empRecord ? null : null}
      </Panel>
    </div>
  );
}
