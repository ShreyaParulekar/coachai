"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { ChartCard, ChartSkeleton } from "./ChartCard";
import type { SunburstSection } from "./charts";

// Charts are code-split: Highcharts must not enter the initial bundle or SSR.
// (next/dynamic requires an object-literal options arg in this Next version.)
const CountryBarsChart = dynamic(() => import("./charts").then((m) => m.CountryBarsChart), { ssr: false, loading: () => <ChartSkeleton /> });
const ObservedChangeChart = dynamic(() => import("./charts").then((m) => m.ObservedChangeChart), { ssr: false, loading: () => <ChartSkeleton /> });
const SectorSunburstChart = dynamic(() => import("./charts").then((m) => m.SectorSunburstChart), { ssr: false, loading: () => <ChartSkeleton /> });
const TrendLinesChart = dynamic(() => import("./charts").then((m) => m.TrendLinesChart), { ssr: false, loading: () => <ChartSkeleton /> });
import { METRIC_RECORDS } from "@/data/market/metrics";
import {
  employmentTotals,
  ISCO08_MAJOR_NAMES,
  isStale,
  isicShortName,
  occupationGroupChange,
  occupationGroupSeries,
  occupationGroupsPresent,
  sectorEmployment,
  sectorGrowthChange,
  sectorShareSeries,
  trendRecords,
  wdiCountries,
  wdiLatestByCountry,
  wdiSeries,
  type WdiKey,
} from "@/data/market/trends";
import type { TrendsPayload } from "@/app/api/industry-insights/market/trends/route";
import type { MetricRecord } from "@/data/market/types";
import { SourceList } from "@/components/data/SourceList";
import { getSources } from "@/data/sources";


type Geo = "IN" | "GLOBAL";
type LoadState =
  | { status: "loading" }
  | { status: "ready"; payload: TrendsPayload }
  | { status: "error" };

/** Client-side bundled fallback — used only when the API itself is unreachable. */
function bundledPayload(): TrendsPayload {
  return {
    origin: "bundled",
    fetchedAt: new Date().toISOString(),
    oldestRetrieved: null,
    records: trendRecords(METRIC_RECORDS),
    sources: [],
  };
}

const COUNTRY_NAMES: Record<string, string> = {
  IN: "India", US: "United States", CN: "China", JP: "Japan", DE: "Germany",
  GB: "United Kingdom", FR: "France", BR: "Brazil", CA: "Canada", AU: "Australia",
  KR: "South Korea", ID: "Indonesia", NG: "Nigeria", ZA: "South Africa",
};
const countryName = (geo: string) => COUNTRY_NAMES[geo] ?? geo;

function latestDelta(points: { year: number; value: number }[]): string | null {
  if (points.length < 2) return null;
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  const d = last.value - prev.value;
  return `${d >= 0 ? "rose" : "fell"} ${Math.abs(d).toFixed(2)} percentage points from ${prev.year} (${prev.value.toFixed(1)}%) to ${last.year} (${last.value.toFixed(1)}%)`;
}

/** Honest empty state for metrics the integrated sources cannot support. */
function Unavailable({ title, reason }: { title: string; reason: string }) {
  return (
    <div className="flex min-h-[140px] flex-col justify-center gap-1 self-stretch rounded-panel border border-dashed border-border bg-surface p-4 sm:p-5">
      <h4 className="text-sm font-medium text-fg-soft">{title}</h4>
      <p className="text-xs leading-relaxed text-muted">{reason}</p>
    </div>
  );
}

function SectionTitle({ id, children, hint }: { id?: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 id={id} className="text-base font-medium text-fg">{children}</h3>
      {hint ? <p className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

/** Origin badge — every chart area declares where its data came from. */
function OriginBadge({ state }: { state: LoadState }) {
  if (state.status === "loading")
    return <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">Loading market data…</span>;
  if (state.status === "error")
    return <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs text-amber-200">Market API unavailable — bundled fallback</span>;
  const p = state.payload;
  const stale = isStale(p.oldestRetrieved);
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs ${
        p.origin === "supabase"
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
          : "border-amber-500/40 bg-amber-500/10 text-amber-200"
      }`}
      title={
        p.dbError
          ? `Database fallback: ${p.dbError}`
          : p.oldestRetrieved
            ? `Oldest source retrieval: ${p.oldestRetrieved}`
            : undefined
      }
    >
      {p.origin === "supabase" ? "Live data · Supabase" : "Bundled snapshot"}
      {p.origin === "bundled" && p.dbError ? " · DB fallback" : ""}
      {stale ? " · stale" : ""}
    </span>
  );
}

function useTrends() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  useEffect(() => {
    let live = true;
    fetch("/api/industry-insights/market/trends")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        if (live) setState({ status: "ready", payload: j as TrendsPayload });
      })
      .catch(() => {
        // API unreachable — serve the checked-in snapshot, clearly labelled.
        if (live) setState({ status: "ready", payload: bundledPayload() });
      });
    return () => {
      live = false;
    };
  }, []);
  return state;
}

function recordsOf(state: LoadState): MetricRecord[] {
  return state.status === "ready" ? state.payload.records : [];
}

const MILLIONS = (v: number) => v / 1000;

export function MarketTrends() {
  const [geo, setGeo] = useState<Geo>("IN");
  const isIndia = geo === "IN";
  const state = useTrends();
  const records = useMemo(() => recordsOf(state), [state]);

  /* ---- derived series (from API records; empty while loading) ---- */
  const inSectors = useMemo(() => sectorEmployment(records, "IN"), [records]);
  const inTotals = useMemo(() => employmentTotals(records, "IN"), [records]);
  const inLatestYear = inTotals.length ? inTotals[inTotals.length - 1].year : null;
  const inLatestTotal = inTotals.length ? inTotals[inTotals.length - 1].value : 0;
  const inSunburst: SunburstSection[] = useMemo(() => {
    if (!inLatestYear) return [];
    return inSectors
      .map((s) => {
        const p = s.points.find((x) => x.year === inLatestYear);
        return p ? { code: s.isic4, name: s.name, sector: s.sector, employed_thousands: p.value } : null;
      })
      .filter((x): x is SunburstSection => x !== null);
  }, [inSectors, inLatestYear]);
  const inSectorShares = useMemo(() => sectorShareSeries(records, "IN"), [records]);
  const inSectionTrend = useMemo(() => {
    const top = [...inSectors]
      .filter((s) => s.isic4 !== "TOTAL")
      .sort((a, b) => (b.points.at(-1)?.value ?? 0) - (a.points.at(-1)?.value ?? 0))
      .slice(0, 8);
    return top.map((s) => ({
      name: isicShortName(s.isic4),
      points: s.points.map((p) => ({ year: p.year, value: MILLIONS(p.value) })),
    }));
  }, [inSectors]);
  const inOccTrend = useMemo(
    () =>
      occupationGroupsPresent(records, "IN").map((g) => ({
        name: ISCO08_MAJOR_NAMES[g] ?? `Group ${g}`,
        points: occupationGroupSeries(records, "IN", g).map((p) => ({ year: p.year, value: MILLIONS(p.value) })),
      })),
    [records],
  );
  const occChangeIN = useMemo(() => occupationGroupChange(records, "IN"), [records]);
  const inSectorGrowth = useMemo(() => sectorGrowthChange(records, "IN"), [records]);
  const inIndustryRanking = useMemo(
    () =>
      inSectors
        .filter((s) => s.isic4 !== "TOTAL")
        .map((s) => {
          const last = s.points[s.points.length - 1];
          return last
            ? { geo: s.isic4, label: `${isicShortName(s.isic4)} (${s.isic4})`, value: MILLIONS(last.value), year: last.year, name: s.name }
            : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
        .sort((a, b) => b.value - a.value)
        .slice(0, 12),
    [inSectors],
  );

  const wdi = (key: WdiKey, g: string) => wdiSeries(records, key, g);
  const latestWdi = (key: WdiKey) => wdiLatestByCountry(records, key);

  /* Latest-year total employment per country (ILOSTAT survey estimates). */
  const globalEmploymentRows = useMemo(() => {
    const geos = new Set<string>();
    for (const r of trendRecords(records)) {
      if (r.kind === "employment" && r.isic4 === "TOTAL") geos.add(r.geo);
    }
    // Fallback for geos without an explicit TOTAL record: any ISIC section data.
    for (const r of trendRecords(records)) {
      if (r.kind === "employment" && r.isic4 && r.isic4 !== "TOTAL" && /^[A-U]$/.test(r.isic4)) geos.add(r.geo);
    }
    return [...geos]
      .map((g) => {
        const t = employmentTotals(records, g);
        if (!t.length) return null;
        const last = t[t.length - 1];
        return { geo: g, label: countryName(g), value: MILLIONS(last.value), year: last.year };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => b.value - a.value);
  }, [records]);

  /* Top-3 economies by latest employment that also have ISCO group data —
     observed occupational-group change shown per economy (not a forecast). */
  const occTopGeos = useMemo(() => {
    const ranked = [...globalEmploymentRows]
      .filter((r) => r.geo !== "IN")
      .sort((a, b) => b.value - a.value)
      .map((r) => r.geo);
    return ranked
      .map((g) => ({ geo: g, name: countryName(g), changes: occupationGroupChange(records, g) }))
      .filter((x) => x.changes.length > 0)
      .slice(0, 3);
  }, [globalEmploymentRows, records]);

  /* Top-3 economies by employment that also have ISIC section series —
     observed industry-section change per economy (not a forecast). */
  const sectorTopGeos = useMemo(() => {
    const ranked = [...globalEmploymentRows]
      .filter((r) => r.geo !== "IN")
      .sort((a, b) => b.value - a.value)
      .map((r) => r.geo);
    return ranked
      .map((g) => ({ geo: g, name: countryName(g), changes: sectorGrowthChange(records, g) }))
      .filter((x) => x.changes.length > 1)
      .slice(0, 3);
  }, [globalEmploymentRows, records]);

  /* Multi-country unemployment trend — all economies with WDI coverage. */
  const globalUnempTrend = useMemo(() => {
    const out: { name: string; points: { year: number; value: number }[] }[] = [];
    for (const g of wdiCountries(records)) {
      const pts = wdiSeries(records, "unemployment_rate", g);
      if (pts.length >= 2) out.push({ name: countryName(g), points: pts });
    }
    return out;
  }, [records]);

  const servicesNote = latestDelta(wdi("services_share", "IN"));
  const unempNote = latestDelta(wdi("unemployment_rate", "IN"));
  const lfprNote = latestDelta(wdi("labour_force_participation", "IN"));
  const youthNote = latestDelta(wdi("youth_unemployment", "IN"));

  const globalUnempRows = latestWdi("unemployment_rate").map((r) => ({
    geo: r.geo, label: countryName(r.geo), value: r.value, year: r.year,
  }));
  const globalYouthRows = latestWdi("youth_unemployment").map((r) => ({
    geo: r.geo, label: countryName(r.geo), value: r.value, year: r.year,
  }));
  const globalLfprRows = latestWdi("labour_force_participation").map((r) => ({
    geo: r.geo, label: countryName(r.geo), value: r.value, year: r.year,
  }));
  const globalServicesRows = latestWdi("services_share").map((r) => ({
    geo: r.geo, label: countryName(r.geo), value: r.value, year: r.year,
  }));
  // A "comparison" chart needs at least two countries — a single bar is not a comparison.
  const hasComparison = globalUnempRows.length >= 2;

  /* Latest-year sector employment share per country (ILOSTAT sections). */
  const globalSectorShareRows = useMemo(() => {
    const out: { geo: string; agriculture: number; industry: number; services: number; year: number }[] = [];
    const allGeos = new Set<string>();
    for (const r of trendRecords(records)) {
      if (r.kind === "employment" && r.sourceId === "ilostat-sector-employment" && r.isic4 !== "TOTAL") allGeos.add(r.geo);
    }
    for (const g of allGeos) {
      const totals = employmentTotals(records, g);
      if (!totals.length) continue;
      const year = totals[totals.length - 1].year;
      const total = totals[totals.length - 1].value;
      const shares = { agriculture: 0, industry: 0, services: 0 };
      for (const row of sectorEmployment(records, g)) {
        const p = row.points.find((x) => x.year === year);
        if (!p) continue;
        const key = row.sector === "Agriculture" ? "agriculture" : row.sector === "Industry" ? "industry" : row.sector === "Services" ? "services" : null;
        if (key) shares[key] += (p.value / total) * 100;
      }
      out.push({ geo: g, ...shares, year });
    }
    return out.sort((a, b) => b.year - a.year || a.geo.localeCompare(b.geo));
  }, [records]);
  const hasSectorShares = new Set(globalSectorShareRows.map((r) => r.geo)).size >= 2;

  const inEmploymentNote = (() => {
    if (inTotals.length < 2) return undefined;
    const last = inTotals[inTotals.length - 1];
    const prev = inTotals[inTotals.length - 2];
    const d = ((last.value - prev.value) / prev.value) * 100;
    return `Total employment ${d >= 0 ? "grew" : "contracted"} ${Math.abs(d).toFixed(1)}% between ${prev.year} and ${last.year} (thousands of persons, ILOSTAT).`;
  })();

  const payloadSources = state.status === "ready" ? state.payload.sources : [];

  const wdiModelledShares = (["agriculture_share", "industry_share", "services_share"] as const)
    .map((k) => ({ name: k === "agriculture_share" ? "Agriculture" : k === "industry_share" ? "Industry" : "Services", points: wdi(k, "IN") }))
    .filter((s) => s.points.length);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-medium text-fg">Labour market intelligence</h3>
          <p className="max-w-2xl text-sm text-fg-soft">
            An independent overview of the Indian and global labour market — industry, occupation and workforce
            indicators. This section does not change with the career selected in Career Explorer; career-specific
            analysis lives there. Where a metric has no reliable source for the selected geography, it is shown as
            unavailable rather than estimated.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <OriginBadge state={state} />
          <div className="flex items-center gap-1 rounded-card border border-border bg-surface p-1" role="group" aria-label="Geography">
            {(["IN", "GLOBAL"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGeo(g)}
                aria-pressed={geo === g}
                className={`rounded-card px-3 py-1.5 text-sm transition-colors ${
                  geo === g ? "bg-brand/15 text-fg" : "text-muted hover:text-fg-soft"
                }`}
              >
                {g === "IN" ? "India" : "Global"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ============ A. Industry & sector overview ============ */}
      <section className="flex flex-col gap-4" aria-labelledby="mt-sector">
        <SectionTitle id="mt-sector" hint="Industry-level employment — ISIC classification, not occupations.">
          Industry &amp; sector overview
        </SectionTitle>
        {isIndia ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard
              id="trend-industry"
              title={`Employment by industry section, India${inLatestYear ? ` (${inLatestYear})` : ""}`}
              subtitle={inLatestYear ? `All employed persons by ISIC Rev.4 section, ${inLatestYear} (ILOSTAT)` : "Loading…"}
              measure="Number of employed persons (thousands), all ages and sexes. Industry classification, not occupational headcount."
              source="ILOSTAT employment by economic activity — processed from India's PLFS"
            >
              {state.status === "loading" ? <ChartSkeleton /> : <SectorSunburstChart sections={inSunburst} year={inLatestYear ?? 0} total={inLatestTotal} />}
            </ChartCard>
            <ChartCard
              id="trend-sector-shares"
              title="Sector shares of employment, India"
              subtitle="Agriculture / industry / services share of total employment, ILOSTAT ISIC sections"
              measure="Each broad sector's share of total employed persons per year, computed from ISIC Rev.4 section employment. India series starts 2018 (PLFS coverage in this dataflow)."
              source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB, India"
            >
              <TrendLinesChart
                title="Sector shares"
                yTitle="Share of employment (%)"
                series={inSectorShares.map((s) => ({ name: s.sector, points: s.points.map((p) => ({ year: p.year, value: p.share })) }))}
              />
            </ChartCard>
            <ChartCard
              id="trend-employment-total"
              title="Total employment, India"
              subtitle={inTotals.length ? `${inTotals[0].year}–${inTotals[inTotals.length - 1].year}, all employed persons` : "Loading…"}
              measure="Total employed persons per year in millions, ILOSTAT ISIC section employment summed across sections (explicit TOTAL records where published). Survey-processed estimate, not a census count."
              source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB, India"
              note={inEmploymentNote}
            >
              <TrendLinesChart
                title="Total employment"
                yTitle="Employed persons (millions)"
                format="{value:,.1f}"
                series={[{ name: "Total employment", points: inTotals.map((p) => ({ year: p.year, value: MILLIONS(p.value) })) }]}
              />
            </ChartCard>
            {inIndustryRanking.length ? (
              <ChartCard
                id="trend-industry-ranking"
                title={`Largest industries by employment, India${inLatestYear ? ` (${inLatestYear})` : ""}`}
                subtitle="Top 12 ISIC Rev.4 sections by employed persons — covers healthcare (Q), IT (J), finance (K), education (P), manufacturing (C), construction (F), agriculture (A), media (R), retail (G) and transport (H) where they rank"
                measure="Employed persons in millions per ISIC section, latest observed year. Industry classification, not occupational headcount; sections outside the top 12 are omitted."
                source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB, India"
              >
                <CountryBarsChart
                  title="Employment by industry"
                  rows={inIndustryRanking}
                  valueFormat={(v: number) => `${v.toFixed(1)}M`}
                />
              </ChartCard>
            ) : null}
            <ChartCard
              id="trend-wdi-shares"
              className="lg:col-span-2"
              title="Modelled sector shares, India"
              subtitle={`World Bank modelled ILO estimate${wdi("services_share", "IN").length ? `, ${wdi("services_share", "IN")[0].year}–${wdi("services_share", "IN").at(-1)!.year}` : ""}`}
              measure="Share of total employment in each broad sector, modelled ILO estimate — a different methodology from the ILOSTAT section shares above; the two are not identical."
              source="World Bank WDI SL.AGR.EMPL.ZS / SL.IND.EMPL.ZS / SL.SRV.EMPL.ZS"
              note={servicesNote ? `Services share: latest observation ${servicesNote}.` : undefined}
            >
              <TrendLinesChart title="Modelled sector shares" yTitle="Share of employment (%)" series={wdiModelledShares} />
            </ChartCard>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {hasSectorShares ? (
              <ChartCard
                id="trend-glob-sectors"
                title="Employment by broad sector — ILOSTAT survey estimates"
                subtitle="Latest available year per country, computed from ISIC Rev.4 section employment"
                measure="Survey-based employment shares by broad sector. Reference years differ by country (Japan ends 2023, Nigeria starts 2024) — compare levels, not year-on-year changes. Canada, South Africa and China lack section-level data in this source."
                source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB"
              >
                <CountryBarsChart
                  title="Sector shares"
                  rows={globalSectorShareRows.flatMap((r) => [
                    { geo: `${r.geo}-a`, label: `${countryName(r.geo)} — agriculture`, value: r.agriculture, year: r.year },
                    { geo: `${r.geo}-i`, label: `${countryName(r.geo)} — industry`, value: r.industry, year: r.year },
                    { geo: `${r.geo}-s`, label: `${countryName(r.geo)} — services`, value: r.services, year: r.year },
                  ])}
                  valueFormat={(v: number) => `${v.toFixed(1)}%`}
                />
              </ChartCard>
            ) : null}
            {globalEmploymentRows.length >= 2 ? (
              <ChartCard
                id="trend-glob-employment"
                title="Total employment by country"
                subtitle="Latest available year per country — ILOSTAT survey estimates"
                measure="All employed persons per country in millions, thousands converted. Labour-market size, not a growth measure — reference years differ by country."
                source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB"
              >
                <CountryBarsChart
                  title="Total employment"
                  rows={globalEmploymentRows}
                  valueFormat={(v: number) => `${v.toFixed(1)}M`}
                />
              </ChartCard>
            ) : null}
            {!hasSectorShares && globalEmploymentRows.length < 2 ? (
              <Unavailable
                title="Country industry comparisons"
                reason="Sector-level and total employment records for multiple countries are not present in the market data response."
              />
            ) : null}
          </div>
        )}
      </section>

      {/* ============ B. Salary trends across industries ============ */}
      <section className="flex flex-col gap-4" aria-labelledby="mt-salary">
        <SectionTitle id="mt-salary" hint="Cross-industry salary coverage is limited — see disclosure.">
          Salary trends across industries
        </SectionTitle>
        {isIndia ? (
          <div className="grid gap-4 md:grid-cols-2">
            <Unavailable
              title="Salary by industry (all sectors)"
              reason="No integrated dataset reports remuneration across all Indian industries. The Labour Bureau Occupational Wage Survey publishes PDF reports only (7th round, 2017 fieldwork, 56 selected industries — not machine-readable and not comprehensive). PLFS earnings microdata requires NADA registration. Available salary data covers only the developer survey cohort (INR-paid respondents) — shown in the developer snapshot below, not as an all-industry benchmark."
            />
            <Unavailable
              title="Salary ranges by occupation"
              reason="No occupation-level salary dataset is integrated. BLS OEWS (US) is inaccessible (bls.gov HTTP 403); Labour Bureau OWS is PDF-only with limited industry coverage; PLFS wage microdata needs registration. Career Explorer shows role-level survey salary where it genuinely exists; this module does not generalise it."
            />
          </div>
        ) : (
          <Unavailable
            title="Global salary comparisons"
            reason="No global salary dataset with compatible currency, methodology and period is integrated. India-vs-world comparisons exist only inside Career Intelligence for surveyed developer roles."
          />
        )}
      </section>

      {/* ============ C. Growth & change ============ */}
      <section className="flex flex-col gap-4" aria-labelledby="mt-growth">
        <SectionTitle id="mt-growth" hint="Official forecasts require a projections source — none is accessible. Observed changes are shown instead, clearly labelled.">
          Growth &amp; change across industries
        </SectionTitle>
        {isIndia ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Unavailable
              title="Projected employment growth"
              reason="No official forecast dataset is integrated. BLS occupational projections (US) are blocked by bot protection; India publishes no machine-readable occupational or industry projections. The charts beside this show OBSERVED employment change — historical change, not a forecast."
            />
            {inSectorGrowth.length ? (
              <ChartCard
                id="trend-sector-growth"
                title="Growing & declining industries, India"
                subtitle={`${inSectorGrowth[0].fromYear}–${inSectorGrowth[0].toYear}, ISIC Rev.4 sections — observed change`}
                measure="Percentage change in employed persons between the first and last observed years per ISIC section. Historical observation only — NOT a projection. Negative values are contracting industries."
                source="ILOSTAT employment by economic activity (ISIC Rev.4), India"
                note={
                  inSectorGrowth.length > 1
                    ? `Fastest-growing: ${isicShortName(inSectorGrowth[0].isic4)} (${inSectorGrowth[0].pctChange >= 0 ? "+" : ""}${inSectorGrowth[0].pctChange.toFixed(1)}%). Steepest decline: ${isicShortName(inSectorGrowth[inSectorGrowth.length - 1].isic4)} (${inSectorGrowth[inSectorGrowth.length - 1].pctChange.toFixed(1)}%).`
                    : undefined
                }
              >
                <ObservedChangeChart
                  title="Industry change"
                  format={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`}
                  rows={inSectorGrowth.map((c) => ({
                    label: isicShortName(c.isic4),
                    value: c.pctChange,
                    detail: `${c.name} · ${(c.from / 1000).toFixed(1)}M → ${(c.to / 1000).toFixed(1)}M (${c.fromYear}–${c.toYear})`,
                  }))}
                />
              </ChartCard>
            ) : null}
            {occChangeIN.length ? (
              <ChartCard
                id="trend-occ-change"
                title="Observed change in occupational-group employment, India"
                subtitle={`${occChangeIN[0].fromYear}–${occChangeIN[0].toYear}, ISCO-08 major groups`}
                measure="Percentage change in employed persons between the first and last observed years per ISCO-08 major group. Historical observation only — NOT a projection or forecast."
                source="ILOSTAT employment by occupation (ISCO-08 major groups), India"
              >
                <ObservedChangeChart
                  title="Observed change"
                  format={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`}
                  rows={occChangeIN.map((c) => ({
                    label: c.name,
                    value: c.pctChange,
                    detail: `${(c.from / 1000).toFixed(1)}M → ${(c.to / 1000).toFixed(1)}M (${c.fromYear}–${c.toYear})`,
                  }))}
                />
              </ChartCard>
            ) : (
              <Unavailable
                title="Observed occupational-group change, India"
                reason="ISCO-08 occupation employment records are not present in the market data response."
              />
            )}
            {inSectionTrend.length ? (
              <ChartCard
                id="trend-section-trend"
                title="Employment trend by industry section, India"
                subtitle="Top 8 ISIC Rev.4 sections by latest employment"
                measure="Employed persons in millions per year per ISIC section. Historical series from PLFS-processed ILOSTAT data — shows which industries grew or contracted; not a forecast."
                source="ILOSTAT DF_EMP_TEMP_SEX_ECO_NB, India"
              >
                <TrendLinesChart
                  title="Industry section employment"
                  yTitle="Employed persons (millions)"
                  format="{value:,.0f}"
                  series={inSectionTrend}
                />
              </ChartCard>
            ) : null}
            {inOccTrend.some((s) => s.points.length) ? (
              <ChartCard
                id="trend-occ-trend"
                title="Employment by occupational group, India"
                subtitle="ISCO-08 major groups, all employed persons"
                measure="Employed persons in millions per year per ISCO-08 major group. Occupational-group level, not unit-level occupations; historical series, not a forecast."
                source="ILOSTAT employment by occupation (ISCO-08 major groups), India"
              >
                <TrendLinesChart
                  title="Occupational group employment"
                  yTitle="Employed persons (millions)"
                  format="{value:,.0f}"
                  series={inOccTrend.filter((s) => s.points.length)}
                />
              </ChartCard>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <Unavailable
              title="Projected employment growth"
              reason="No official forecast dataset is accessible for any covered country (BLS blocked; no other machine-readable projections source). Observed historical changes for the largest economies are shown below — not forecasts."
            />
            {sectorTopGeos.length ? (
              <div className="flex flex-col gap-3">
                <SectionTitle hint="Observed change in employed persons per ISIC Rev.4 section — historical, not a forecast.">
                  Industry-section change — largest economies
                </SectionTitle>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {sectorTopGeos.map(({ geo: g, name, changes }) => (
                    <ChartCard
                      key={g}
                      id={`trend-sector-growth-${g.toLowerCase()}`}
                      title={`Growing & declining industries, ${name}`}
                      subtitle={`${changes[0].fromYear}–${changes[0].toYear}, ISIC Rev.4 sections — observed change`}
                      measure="Percentage change in employed persons between the first and last observed years per ISIC section (ILOSTAT, national labour force surveys). Historical observation only — NOT a projection. Reference periods vary by country."
                      source={`ILOSTAT employment by economic activity (ISIC Rev.4), ${name}`}
                    >
                      <ObservedChangeChart
                        title="Industry change"
                        format={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`}
                        rows={changes.map((c) => ({
                          label: isicShortName(c.isic4),
                          value: c.pctChange,
                          detail: `${c.name} · ${(c.from / 1000).toFixed(1)}M → ${(c.to / 1000).toFixed(1)}M (${c.fromYear}–${c.toYear})`,
                        }))}
                      />
                    </ChartCard>
                  ))}
                </div>
              </div>
            ) : null}
            {occTopGeos.length ? (
              <div className="flex flex-col gap-3">
                <SectionTitle hint="Observed change in employed persons per ISCO-08 major group — historical, not a forecast.">
                  Occupational-group change — largest economies
                </SectionTitle>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {occTopGeos.map(({ geo: g, name, changes }) => (
                    <ChartCard
                      key={g}
                      id={`trend-occ-change-${g.toLowerCase()}`}
                      title={`Observed change in occupational-group employment, ${name}`}
                      subtitle={`${changes[0].fromYear}–${changes[0].toYear}, ISCO-08 major groups`}
                      measure="Percentage change in employed persons between the first and last observed years per ISCO-08 major group (ILOSTAT, processed from national labour force surveys). Historical observation only — NOT a projection or forecast."
                      source={`ILOSTAT employment by occupation (ISCO-08 major groups), ${name}`}
                    >
                      <ObservedChangeChart
                        title="Observed change"
                        format={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`}
                        rows={changes.map((c) => ({
                          label: c.name,
                          value: c.pctChange,
                          detail: `${(c.from / 1000).toFixed(1)}M → ${(c.to / 1000).toFixed(1)}M (${c.fromYear}–${c.toYear})`,
                        }))}
                      />
                    </ChartCard>
                  ))}
                </div>
              </div>
            ) : (
              <Unavailable
                title="Observed occupational-group change"
                reason="ISCO-08 occupation employment records for multiple countries are not present in the market data response."
              />
            )}
          </div>
        )}
      </section>

      {/* ============ D. Skills in demand ============ */}
      <section className="flex flex-col gap-4" aria-labelledby="mt-skills">
        <SectionTitle id="mt-skills" hint="Cross-industry employer-requested skills require a postings dataset that supports skill analysis — not yet integrated.">
          Skills in demand across industries
        </SectionTitle>
        <Unavailable
          title="Employer-requested skills across industries"
          reason="The connected job-board providers return listings, not aggregated skill-demand statistics, and no cross-industry skills survey is integrated. ESCO and O*NET are occupational skills taxonomies — they describe what occupations require, not what employers currently request. Technology usage data in the technology-workforce subsection is a survey cohort — it is not employer demand."
        />
      </section>

      {/* ============ E. Hiring & employment outlook ============ */}
      <section className="flex flex-col gap-4" aria-labelledby="mt-outlook">
        <SectionTitle id="mt-outlook" hint="Actual employment statistics only — job-posting counts are a different measurement and are not displayed as employment.">
          Hiring &amp; employment outlook
        </SectionTitle>
        {isIndia ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <ChartCard
              id="trend-unemployment"
              title="Unemployment rate, India"
              subtitle={`World Bank modelled ILO estimate${wdi("unemployment_rate", "IN").length ? `, ${wdi("unemployment_rate", "IN")[0].year}–${wdi("unemployment_rate", "IN").at(-1)!.year}` : ""}`}
              measure="Total unemployment as a share of the total labour force, modelled ILO estimate. Annual series — a labour-market indicator, not a hiring forecast."
              source="World Bank WDI SL.UEM.TOTL.ZS"
              note={unempNote ? `Latest observation: ${unempNote}.` : undefined}
            >
              <TrendLinesChart title="Unemployment" yTitle="Unemployment (% of labour force)" series={[{ name: "Unemployment rate", points: wdi("unemployment_rate", "IN") }]} />
            </ChartCard>
            <ChartCard
              id="trend-lfpr"
              title="Labour-force participation, India"
              subtitle={`World Bank modelled ILO estimate${wdi("labour_force_participation", "IN").length ? `, ${wdi("labour_force_participation", "IN")[0].year}–${wdi("labour_force_participation", "IN").at(-1)!.year}` : ""}`}
              measure="Share of the population aged 15+ that is economically active, modelled ILO estimate."
              source="World Bank WDI SL.TLF.CACT.ZS"
              note={lfprNote ? `Latest observation: ${lfprNote}.` : undefined}
            >
              <TrendLinesChart title="LFPR" yTitle="Participation (% of population 15+)" series={[{ name: "Labour-force participation", points: wdi("labour_force_participation", "IN") }]} />
            </ChartCard>
            <ChartCard
              id="trend-youth-unemployment"
              title="Youth unemployment, India"
              subtitle={`World Bank modelled ILO estimate${wdi("youth_unemployment", "IN").length ? `, ${wdi("youth_unemployment", "IN")[0].year}–${wdi("youth_unemployment", "IN").at(-1)!.year}` : ""}`}
              measure="Unemployment among ages 15–24 as a share of the youth labour force, modelled ILO estimate — a leading indicator for new entrants to the labour market."
              source="World Bank WDI SL.UEM.1524.ZS"
              note={youthNote ? `Latest observation: ${youthNote}.` : undefined}
            >
              <TrendLinesChart title="Youth unemployment" yTitle="Youth unemployment (% of youth labour force)" series={[{ name: "Youth unemployment", points: wdi("youth_unemployment", "IN") }]} />
            </ChartCard>
            <Unavailable
              title="Hiring activity by industry"
              reason="Job-board posting counts are listing volumes at connected employers, not labour-market hiring rates, and are not aggregated into industry statistics. No reliable posting-growth dataset is integrated."
            />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {hasComparison ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <ChartCard
                    id="trend-glob-unemp"
                    title="Unemployment rate by country"
                    subtitle="Latest available year per country — World Bank modelled ILO estimate"
                    measure="Total unemployment as a share of the labour force. Latest observation year differs by country (shown in tooltips)."
                    source="World Bank WDI SL.UEM.TOTL.ZS"
                  >
                    <CountryBarsChart title="Unemployment" rows={globalUnempRows} valueFormat={(v: number) => `${v.toFixed(1)}%`} />
                  </ChartCard>
                  <ChartCard
                    id="trend-glob-youth"
                    title="Youth unemployment by country"
                    subtitle="Latest available year per country — World Bank modelled ILO estimate"
                    measure="Unemployment among ages 15–24 as a share of the youth labour force — the cohort most relevant to career entrants. Latest year differs by country."
                    source="World Bank WDI SL.UEM.1524.ZS"
                  >
                    <CountryBarsChart title="Youth unemployment" rows={globalYouthRows} valueFormat={(v: number) => `${v.toFixed(1)}%`} />
                  </ChartCard>
                  <ChartCard
                    id="trend-glob-lfpr"
                    title="Labour-force participation by country"
                    subtitle="Latest available year per country — World Bank modelled ILO estimate"
                    measure="Share of population aged 15+ in the labour force. Comparable definition across countries."
                    source="World Bank WDI SL.TLF.CACT.ZS"
                  >
                    <CountryBarsChart title="LFPR" rows={globalLfprRows} valueFormat={(v: number) => `${v.toFixed(1)}%`} />
                  </ChartCard>
                  <ChartCard
                    id="trend-glob-services"
                    title="Services share of employment by country"
                    subtitle="Latest available year per country — World Bank modelled ILO estimate"
                    measure="Share of total employment in services. Modelled estimate, not a survey tabulation — compare with the ILOSTAT sector shares above, which use survey data."
                    source="World Bank WDI SL.SRV.EMPL.ZS"
                  >
                    <CountryBarsChart title="Services share" rows={globalServicesRows} valueFormat={(v: number) => `${v.toFixed(1)}%`} />
                  </ChartCard>
                </div>
                {globalUnempTrend.length >= 2 ? (
                  <ChartCard
                    id="trend-glob-unemp-lines"
                    title="Unemployment trend — covered economies"
                    subtitle={`${Math.min(...globalUnempTrend.map((s) => s.points[0].year))}–${Math.max(...globalUnempTrend.map((s) => s.points.at(-1)!.year))}, World Bank modelled ILO estimate`}
                    measure="Total unemployment as a share of the labour force, annual series per economy. Reference periods differ by country — gaps are not interpolated."
                    source="World Bank WDI SL.UEM.TOTL.ZS"
                  >
                    <TrendLinesChart
                      title="Unemployment by economy"
                      yTitle="Unemployment (% of labour force)"
                      series={globalUnempTrend}
                    />
                  </ChartCard>
                ) : null}
              </>
            ) : (
              <Unavailable
                title="Country comparisons"
                reason="Fewer than two countries have labour-market indicator records in the market data response."
              />
            )}
            <div className="grid gap-4 md:grid-cols-2">
              <Unavailable
                title="Hiring activity by industry"
                reason="Job-board posting counts are listing volumes at connected employers, not labour-market hiring rates, and are not aggregated into industry statistics. No reliable posting-growth dataset is integrated."
              />
              <Unavailable
                title="Global employment outlook"
                reason="Country-level unemployment, youth unemployment, participation and sector-share series are shown above. A single 'global' labour-market indicator does not exist — ILO modelled world aggregates are not integrated; each country series is reported under its own geography."
              />
            </div>
          </div>
        )}
      </section>

      {/* ============ G. Sources & methodology ============ */}
      <section className="flex flex-col gap-3" aria-labelledby="mt-sources">
        <SectionTitle id="mt-sources">Sources &amp; methodology</SectionTitle>
        <div className="rounded-panel border border-border bg-surface p-4 sm:p-5">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-fg-soft">
            <li>World Bank series are modelled ILO estimates at country level — not occupational or industry statistics.</li>
            <li>ILOSTAT employment is processed from national labour force surveys (India: PLFS) and classified by ISIC Rev.4 section or ISCO-08 major group — industry/occupational-group level, not unit-level occupations.</li>
            <li>Reference periods vary by country; comparisons use each country&apos;s latest available year and are labelled accordingly.</li>
            <li>All-industry sections use ILOSTAT/World Bank data across ISIC sections and ISCO-08 groups; the technology-workforce subsection is a self-selected developer survey cohort covering software roles only — it does not represent other industries.</li>
            <li>Salary figures are limited to the INR-paid developer cohort; cross-industry salary data is unavailable (Labour Bureau OWS is PDF-only; PLFS microdata requires registration; BLS is bot-blocked).</li>
            <li>Missing metrics are shown as unavailable — never estimated, interpolated or zero-filled.</li>
            <li>This module is independent of the selected career; it does not change with Career Explorer.</li>
            <li>
              Data origin: {state.status === "ready" ? (state.payload.origin === "supabase" ? "Supabase market_metrics (live)" : "bundled snapshot fallback") : "loading"}
              {state.status === "ready" && state.payload.oldestRetrieved ? ` · oldest retrieval ${state.payload.oldestRetrieved}` : ""}
            </li>
          </ul>
          <div className="mt-3">
            <SourceList
              sources={[
                ...payloadSources.map((s) => ({
                  id: s.id, title: s.title, publisher: s.publisher, url: s.url,
                  kind: "statistics" as const, retrieved: s.retrieved ?? "2026-11-23",
                  published: s.published, geography: s.geography, methodology: s.methodology, license: s.license,
                })),
                // SO survey source is bundled-only (survey cohort, not a trend record)
                ...getSources(isIndia ? (["so-2025"] as const) : ([] as const)).filter(
                  (s) => !payloadSources.some((p) => p.id === s.id),
                ),
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
