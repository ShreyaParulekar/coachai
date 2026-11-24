"use client";

import { Chart, type ChartOptions } from "@highcharts/react";
import "highcharts/es-modules/masters/highcharts-more.src.js";
import "highcharts/es-modules/masters/modules/dumbbell.src.js";
import "highcharts/es-modules/masters/modules/sunburst.src.js";
import "highcharts/es-modules/masters/modules/sankey.src.js";
import "highcharts/es-modules/masters/modules/dependency-wheel.src.js";
import "highcharts/es-modules/masters/modules/pareto.src.js";
import "highcharts/es-modules/masters/modules/accessibility.src.js";
import { useMemo } from "react";
import { formatInr, formatUsd, roleLabel, salaryComparison } from "@/data/industry";
import { employment, languagePareto, roleSkillLinks, salaryDistribution, skillDemand, desiredVsUsed } from "@/data/market/cohorts";
import { wbLabour } from "@/data/market/metrics";
import { SO_DEVTYPE_ROLE } from "@/data/market/mappings";
import type { RoleInsight } from "@/data/industry";

/** Pastel series palette that stays readable on the site's surface colour. */
export const CHART_COLORS = ["#a7c4a0", "#f4b9a7", "#f5d58a", "#c9b8e2", "#9ec9e2", "#e8a6c1", "#b9d8c2", "#f2c89b"];
const TEXT = "var(--color-fg-soft)";
const GRID = "var(--color-border)";

function base(title: string, extra: ChartOptions): ChartOptions {
  return {
    chart: { backgroundColor: "transparent", style: { fontFamily: "inherit" }, spacing: [8, 8, 8, 8], ...extra.chart },
    title: { text: undefined },
    credits: { enabled: false },
    accessibility: { enabled: true, description: title },
    colors: CHART_COLORS,
    legend: {
      itemStyle: { color: TEXT, fontWeight: "500", fontSize: "12px" },
      itemHoverStyle: { color: "var(--color-fg)" },
    },
    tooltip: {
      backgroundColor: "var(--color-surface-deep)",
      borderColor: GRID,
      style: { color: "var(--color-fg)", fontSize: "12px" },
      ...extra.tooltip,
    },
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== "chart" && k !== "tooltip")),
  };
}

const axisLabels = { style: { color: TEXT, fontSize: "11px" } };
const fill = { style: { width: "100%", height: "100%" } };

function EmptyChart({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center rounded-card bg-surface-deep p-6 text-center">
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

/** Reverse lookup: taxonomy roleId -> SO DevType label used in chart data. */
function devTypeForRole(roleId?: string): string | undefined {
  if (!roleId) return undefined;
  return Object.entries(SO_DEVTYPE_ROLE).find(([, id]) => id === roleId)?.[0];
}

/* ------------------------------------------------------------------ */
/* Salary dumbbell — selection-aware                                   */
/* ------------------------------------------------------------------ */

export function SalaryDumbbellChart({ roleId }: { roleId?: string }) {
  const devType = devTypeForRole(roleId);
  const roleName = devType ? roleLabel(devType) : undefined;
  const rows = useMemo(
    () => (roleName ? salaryComparison.filter((r) => r.role === roleName) : salaryComparison),
    [roleName],
  );
  const options = useMemo<ChartOptions>(() => {
    if (!rows.length)
      return base("No salary comparison rows for this career", {});
    return base("Median annual pay in US dollars, India compared with the rest of the world, by role and experience", {
      chart: { type: "dumbbell", inverted: true },
      xAxis: {
        categories: rows.map((r) => r.short),
        labels: { ...axisLabels, style: { ...axisLabels.style, textOverflow: "none", whiteSpace: "nowrap" } },
        lineColor: GRID,
      },
      yAxis: {
        title: { text: "Median annual pay (USD)", style: { color: TEXT } },
        labels: { ...axisLabels, formatter() { return `$${Number(this.value) / 1000}k`; } },
        gridLineColor: GRID,
      },
      legend: { enabled: false },
      tooltip: {
        formatter() {
          const r = rows[this.index];
          return `<b>${r.label}</b><br/>India: ${formatUsd(r.india)} (n=${r.nIndia})<br/>Rest of world: ${formatUsd(r.global)} (n=${r.nGlobal})`;
        },
      },
      series: [
        {
          type: "dumbbell",
          name: "Median pay",
          connectorWidth: 3,
          lowColor: CHART_COLORS[0],
          color: CHART_COLORS[1],
          marker: { radius: 5 },
          data: rows.map((r) => ({ low: r.india, high: r.global })),
        },
      ],
    });
  }, [rows]);
  if (!rows.length) return <EmptyChart label="No India-vs-global salary rows exist for this career." />;
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Skills bubble — cohort or role-scoped, "usage" terminology          */
/* ------------------------------------------------------------------ */

export function SkillsBubbleChart({ role }: { role?: RoleInsight }) {
  const groups = useMemo(() => {
    if (role) {
      return [
        { group: "Languages", items: role.languages.slice(0, 5) },
        { group: "Web frameworks", items: role.frameworks.slice(0, 5) },
        { group: "Databases", items: role.databases.slice(0, 5) },
        { group: "Platforms/tools", items: role.platforms.slice(0, 5) },
      ].filter((g) => g.items.length);
    }
    return skillDemand(5);
  }, [role]);
  const options = useMemo<ChartOptions>(
    () =>
      base(
        role
          ? `Share of ${role.title} respondents who used each technology in the past year`
          : "Share of Indian professional developers who used each technology in the past year",
        {
          chart: { type: "packedbubble" },
          tooltip: {
            formatter() {
              const ctx = this as unknown as { point: Highcharts.Point & { name: string; value: number; count?: number }; series: Highcharts.Series };
              const g = groups[ctx.series.index] as { group: string; answered?: number; items: { name: string; count?: number }[] } | undefined;
              const p = ctx.point;
              const n = p.count ?? g?.items.find((i) => i.name === p.name)?.count;
              return `<b>${p.name}</b> · ${g?.group ?? ""}<br/>${p.value}% of ${g?.answered?.toLocaleString("en-IN") ?? "?"} respondents${n !== undefined ? `<br/>${n.toLocaleString("en-IN")} developers` : ""}`;
            },
          },
          plotOptions: {
            packedbubble: {
              minSize: "24%",
              maxSize: "110%",
              layoutAlgorithm: { splitSeries: false, gravitationalConstant: 0.02 },
              dataLabels: {
                enabled: true,
                format: "{point.name}",
                filter: { property: "y", operator: ">", value: 25 },
                allowOverlap: false,
                style: { color: "#1f2a1f", textOutline: "none", fontWeight: "500", fontSize: "10px" },
              },
            },
          },
          series: groups.map((g) => ({
            type: "packedbubble" as const,
            name: g.group,
            data: g.items.map((i) => ({ name: i.name, value: i.pct, count: i.count })),
          })),
        },
      ),
    [groups, role],
  );
  if (!groups.length) return <EmptyChart label="No skill-usage data for this career." />;
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Industry sunburst — cohort/industry level                           */
/* ------------------------------------------------------------------ */

export function IndustrySunburstChart() {
  const options = useMemo<ChartOptions>(() => {
    const sectors = ["Agriculture", "Industry", "Services"];
    const data: Highcharts.PointOptionsObject[] = [{ id: "india", parent: "", name: "India" }];
    sectors.forEach((s, i) => data.push({ id: s, parent: "india", name: s, color: CHART_COLORS[i] }));
    for (const s of employment.sections) {
      data.push({ id: s.code, parent: s.sector, name: s.name, value: s.employed_thousands } as Highcharts.PointOptionsObject);
    }
    return base(`Employment in India by sector and industry, ${employment.year}`, {
      tooltip: {
        formatter() {
          const p = this as Highcharts.Point & { value?: number; node?: { val?: number } };
          const v = p.value ?? p.node?.val ?? 0;
          return `<b>${p.name}</b><br/>${(v / 1000).toFixed(1)} million employed<br/>${((v / employment.total) * 100).toFixed(1)}% of total`;
        },
      },
      series: [
        {
          type: "sunburst",
          name: "Employment",
          data,
          allowTraversingTree: true,
          cursor: "pointer",
          borderColor: "var(--color-surface)",
          levels: [
            { level: 1, levelIsConstant: false, dataLabels: { style: { color: TEXT } } },
            { level: 2, colorByPoint: true },
            { level: 3, colorVariation: { key: "brightness", to: -0.25 } },
          ],
          dataLabels: {
            style: { color: "#1f2a1f", textOutline: "none", fontSize: "10px", fontWeight: "500" },
            filter: { property: "outerArcLength", operator: ">", value: 40 },
          },
        },
      ],
    });
  }, []);
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Skill-career wheel — filtered to one role                           */
/* ------------------------------------------------------------------ */

export function SkillCareerWheelChart({ role }: { role?: RoleInsight }) {
  const links = useMemo(() => {
    if (!role) return roleSkillLinks;
    // roleSkillLinks 'from' uses shortRole() labels; match on the insight title loosely.
    return roleSkillLinks.filter((l) => l.role === role.title || l.from === role.title.replace(/ developer$/i, ""));
  }, [role]);
  const options = useMemo<ChartOptions>(
    () =>
      base(role ? `Languages used by ${role.title} respondents` : "Languages used by Indian developers in each role", {
        tooltip: {
          pointFormatter() {
            const p = this as Highcharts.Point & { from?: string; to?: string; weight?: number };
            const link = links.find((l) => l.from === p.from && l.to === p.to);
            if (!link) return `<b>${p.name}</b>`;
            return `<b>${link.role} → ${link.to}</b><br/>${link.weight} of ${link.nRole} respondents (${link.pctOfRole}%)`;
          },
        },
        series: [
          {
            type: "dependencywheel",
            name: "Role to language",
            keys: ["from", "to", "weight"],
            data: links.map((l) => [l.from, l.to, l.weight]),
            dataLabels: {
              color: "var(--color-fg-soft)",
              style: { textOutline: "none", fontSize: "10px", fontWeight: "500" },
              textPath: { enabled: true },
              distance: 8,
            },
            size: "88%",
          } as unknown as Highcharts.SeriesOptionsType,
        ],
      }),
    [links, role],
  );
  if (!links.length) return <EmptyChart label="No role-to-skill link data for this career." />;
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Pareto — cohort snapshot, "usage" wording                           */
/* ------------------------------------------------------------------ */

export function SkillsParetoChart() {
  const options = useMemo<ChartOptions>(() => {
    const { answered, items } = languagePareto(10);
    return base("Cumulative share of the ten most used languages among Indian professional developers", {
      xAxis: {
        categories: items.map((i) => i.name),
        labels: { ...axisLabels, rotation: -45, step: 1, style: { ...axisLabels.style, fontSize: "10px" } },
        lineColor: GRID,
      },
      yAxis: [
        { title: { text: "Respondents", style: { color: TEXT } }, labels: axisLabels, gridLineColor: GRID },
        {
          title: { text: "Cumulative share", style: { color: TEXT } },
          labels: { ...axisLabels, format: "{value}%" },
          opposite: true,
          max: 100,
          min: 0,
          gridLineWidth: 0,
        },
      ],
      tooltip: {
        shared: true,
        formatter() {
          const i = items[this.points?.[0]?.index ?? this.index];
          if (!i) return false;
          const cum = items.slice(0, (this.points?.[0]?.index ?? this.index) + 1).reduce((a, x) => a + x.pct, 0);
          return `<b>${i.name}</b><br/>${i.count.toLocaleString("en-IN")} respondents (${i.pct}% of ${answered.toLocaleString("en-IN")})<br/>Cumulative share of top languages: ${cum.toFixed(1)}%`;
        },
      },
      series: [
        { type: "pareto", name: "Cumulative share of mentions", yAxis: 1, zIndex: 10, baseSeries: 1, color: CHART_COLORS[1], tooltip: { valueSuffix: "%", valueDecimals: 1 } },
        { type: "column", name: "Respondents who used it", zIndex: 2, color: CHART_COLORS[0], data: items.map((i) => i.count) },
      ],
    });
  }, []);
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Salary box plot — INR-payer cohort, disclosure required              */
/* ------------------------------------------------------------------ */

export function SalaryBoxPlotChart() {
  const options = useMemo<ChartOptions>(
    () =>
      base("Annual pay in rupees for Indian professional developers paid in INR, by years of work experience", {
        chart: { type: "boxplot" },
        xAxis: {
          categories: salaryDistribution.map((b) => b.band),
          labels: axisLabels,
          lineColor: GRID,
          title: { text: "Work experience", style: { color: TEXT } },
        },
        yAxis: {
          title: { text: "Annual pay (₹ lakh)", style: { color: TEXT } },
          labels: { ...axisLabels, formatter() { return `${Number(this.value) / 1e5}`; } },
          gridLineColor: GRID,
        },
        legend: { enabled: false },
        tooltip: {
          formatter() {
            const b = salaryDistribution[this.index];
            return `<b>${b.band}</b> (n=${b.n})<br/>5th pct: ${formatInr(b.low)}<br/>25th: ${formatInr(b.q1)}<br/>Median: ${formatInr(b.median)}<br/>75th: ${formatInr(b.q3)}<br/>95th: ${formatInr(b.high)}`;
          },
        },
        series: [
          {
            type: "boxplot",
            name: "Annual pay",
            color: CHART_COLORS[0],
            fillColor: "rgba(167,196,160,0.35)",
            medianColor: CHART_COLORS[1],
            medianWidth: 3,
            data: salaryDistribution.map((b) => [b.low, b.q1, b.median, b.q3, b.high]),
          },
        ],
      }),
    [],
  );
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* World Bank labour line charts — real historical series              */
/* ------------------------------------------------------------------ */

export function WbLineChart({ indicator }: { indicator: "services_share" | "unemployment_rate" }) {
  const series = wbLabour[indicator];
  const unitLabel = indicator === "services_share" ? "share of total employment" : "share of the labour force";
  const options = useMemo<ChartOptions>(
    () =>
      base(series.label, {
        chart: { type: "line" },
        xAxis: {
          categories: series.points.map((p) => String(p.year)),
          labels: { ...axisLabels, rotation: series.points.length > 10 ? -45 : 0, style: { ...axisLabels.style, fontSize: "11px" } },
          lineColor: GRID,
          title: { text: "Year", style: { color: TEXT } },
        },
        yAxis: {
          title: { text: series.unit === "pct" ? `${unitLabel} (%)` : "Value", style: { color: TEXT } },
          labels: { ...axisLabels, format: "{value}%" },
          gridLineColor: GRID,
          min: 0,
        },
        legend: { enabled: false },
        tooltip: {
          formatter() {
            const p = series.points[this.index];
            if (!p) return false;
            const prev = this.index > 0 ? series.points[this.index - 1] : undefined;
            const delta = prev ? p.value - prev.value : null;
            return `<b>${p.year}</b><br/>${p.value.toFixed(2)}% ${unitLabel}${delta !== null ? `<br/>${delta >= 0 ? "+" : ""}${delta.toFixed(2)} pp vs ${prev!.year}` : ""}`;
          },
        },
        plotOptions: {
          series: {
            marker: { enabled: series.points.length <= 15, radius: 3 },
            dataLabels: {
              enabled: true,
              format: "{point.y:.1f}",
              allowOverlap: false,
              style: { color: TEXT, fontSize: "10px", textOutline: "none" },
              filter: { property: "y", operator: ">", value: -1 },
            },
          },
        },
        series: [{ type: "line", name: series.label, color: CHART_COLORS[0], data: series.points.map((p) => p.value) }],
      }),
    [series, unitLabel],
  );
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Market Trends charts — props-driven, record-derived data            */
/* ------------------------------------------------------------------ */

export type SunburstSection = {
  code: string;
  name: string;
  sector: string;
  employed_thousands: number;
};

/** ISIC employment sunburst built from normalized records (any year/cross-section). */
export function SectorSunburstChart({
  sections,
  year,
  total,
}: {
  sections: SunburstSection[];
  year: number;
  total: number;
}) {
  const options = useMemo<ChartOptions>(() => {
    const sectors = [...new Set(sections.map((s) => s.sector))];
    const data: Highcharts.PointOptionsObject[] = [{ id: "root", parent: "", name: "Total employment" }];
    sectors.forEach((s, i) => data.push({ id: `sec-${i}`, parent: "root", name: s, color: CHART_COLORS[i % CHART_COLORS.length] }));
    for (const s of sections) {
      const secIdx = sectors.indexOf(s.sector);
      data.push({
        id: s.code,
        parent: `sec-${secIdx}`,
        name: s.name,
        value: s.employed_thousands,
      } as Highcharts.PointOptionsObject);
    }
    return base(`Employment by sector and industry section, ${year}`, {
      tooltip: {
        formatter() {
          const p = this as Highcharts.Point & { value?: number; node?: { val?: number } };
          const v = p.value ?? p.node?.val ?? 0;
          return `<b>${p.name}</b><br/>${(v / 1000).toFixed(1)} million employed<br/>${total ? `${((v / total) * 100).toFixed(1)}% of total` : ""}`;
        },
      },
      series: [
        {
          type: "sunburst",
          name: "Employment",
          data,
          allowTraversingTree: true,
          cursor: "pointer",
          borderColor: "var(--color-surface)",
          levels: [
            { level: 1, levelIsConstant: false, dataLabels: { style: { color: TEXT } } },
            { level: 2, colorByPoint: true },
            { level: 3, colorVariation: { key: "brightness", to: -0.25 } },
          ],
          dataLabels: {
            style: { color: "#1f2a1f", textOutline: "none", fontSize: "10px", fontWeight: "500" },
            filter: { property: "outerArcLength", operator: ">", value: 40 },
          },
        },
      ],
    });
  }, [sections, year, total]);
  if (!sections.length) return <EmptyChart label="No sector employment data for this geography." />;
  return <Chart options={options} containerProps={fill} />;
}

/** Multi-series line chart for sector-share or indicator trends. */
export function TrendLinesChart({
  title,
  series,
  yTitle,
  format = "{value}%",
}: {
  title: string;
  series: { name: string; color?: string; points: { year: number; value: number }[] }[];
  yTitle: string;
  format?: string;
}) {
  const years = useMemo(
    () => [...new Set(series.flatMap((s) => s.points.map((p) => p.year)))].sort((a, b) => a - b),
    [series],
  );
  const options = useMemo<ChartOptions>(
    () =>
      base(title, {
        chart: { type: "line" },
        xAxis: {
          categories: years.map(String),
          labels: { ...axisLabels, rotation: years.length > 10 ? -45 : 0 },
          lineColor: GRID,
          title: { text: "Year", style: { color: TEXT } },
        },
        yAxis: { title: { text: yTitle, style: { color: TEXT } }, labels: { ...axisLabels, format }, gridLineColor: GRID, min: 0 },
        tooltip: { shared: true },
        plotOptions: {
          series: { marker: { enabled: years.length <= 15, radius: 3 } },
        },
        series: series.map((s, i) => ({
          type: "line" as const,
          name: s.name,
          color: s.color ?? CHART_COLORS[i % CHART_COLORS.length],
          data: years.map((y) => {
            const p = s.points.find((x) => x.year === y);
            return p ? p.value : null;
          }),
        })),
      }),
    [title, series, years, yTitle, format],
  );
  if (!series.length || !series.some((s) => s.points.length)) {
    return <EmptyChart label="No time-series data for this geography." />;
  }
  return <Chart options={options} containerProps={fill} />;
}

/** Horizontal bar chart of latest-year values across countries. */
export function CountryBarsChart({
  title,
  rows,
  valueFormat,
}: {
  title: string;
  rows: { geo: string; label: string; value: number; year: number }[];
  valueFormat: (v: number) => string;
}) {
  const sorted = useMemo(() => [...rows].sort((a, b) => b.value - a.value), [rows]);
  const options = useMemo<ChartOptions>(
    () =>
      base(title, {
        chart: { type: "bar", inverted: true },
        xAxis: {
          categories: sorted.map((r) => r.label),
          labels: axisLabels,
          lineColor: GRID,
        },
        yAxis: {
          title: { text: "Value", style: { color: TEXT } },
          labels: axisLabels,
          gridLineColor: GRID,
        },
        legend: { enabled: false },
        tooltip: {
          formatter() {
            const r = sorted[this.index];
            if (!r) return false;
            return `<b>${r.label}</b><br/>${valueFormat(r.value)} (${r.year})`;
          },
        },
        series: [{ type: "bar", name: title, color: CHART_COLORS[0], data: sorted.map((r) => r.value) }],
      }),
    [title, sorted, valueFormat],
  );
  if (!sorted.length) return <EmptyChart label="No country comparison data." />;
  return <Chart options={options} containerProps={fill} />;
}

/** Observed change chart — explicitly NOT a forecast. */
export function ObservedChangeChart({
  title,
  rows,
  format,
}: {
  title: string;
  rows: { label: string; value: number; detail: string }[];
  format: (v: number) => string;
}) {
  const sorted = useMemo(() => [...rows].sort((a, b) => b.value - a.value), [rows]);
  const options = useMemo<ChartOptions>(
    () =>
      base(title, {
        chart: { type: "bar", inverted: true },
        xAxis: {
          categories: sorted.map((r) => r.label),
          labels: { ...axisLabels, style: { ...axisLabels.style, textOverflow: "none", whiteSpace: "nowrap" } },
          lineColor: GRID,
        },
        yAxis: { title: { text: "Change", style: { color: TEXT } }, labels: axisLabels, gridLineColor: GRID },
        legend: { enabled: false },
        tooltip: {
          formatter() {
            const r = sorted[this.index];
            if (!r) return false;
            return `<b>${r.label}</b><br/>${format(r.value)}<br/><span style="color:${TEXT}">${r.detail}</span>`;
          },
        },
        series: [{ type: "bar", name: title, color: CHART_COLORS[0], data: sorted.map((r) => r.value) }],
      }),
    [title, sorted, format],
  );
  if (!sorted.length) return <EmptyChart label="No observed-change data." />;
  return <Chart options={options} containerProps={fill} />;
}

/* ------------------------------------------------------------------ */
/* Desired vs used languages — single-survey snapshot                  */
/* ------------------------------------------------------------------ */

export function DesiredVsUsedChart() {
  const data = useMemo(() => desiredVsUsed(10), []);
  const options = useMemo<ChartOptions>(
    () =>
      base("Languages Indian developers want to work with vs currently use (2025 snapshot)", {
        chart: { type: "column" },
        xAxis: {
          categories: data.map((d) => d.name),
          labels: { ...axisLabels, rotation: -45, step: 1, style: { ...axisLabels.style, fontSize: "10px" } },
          lineColor: GRID,
        },
        yAxis: { title: { text: "Share of respondents (%)", style: { color: TEXT } }, labels: axisLabels, gridLineColor: GRID, max: 100 },
        legend: {
          enabled: true,
          itemStyle: { color: TEXT, fontWeight: "500", fontSize: "12px" },
          itemHoverStyle: { color: "var(--color-fg)" },
        },
        tooltip: {
          shared: true,
          formatter() {
            const i = data[this.points?.[0]?.index ?? this.index];
            if (!i) return false;
            const sign = i.gap > 0 ? "+" : "";
            return `<b>${i.name}</b><br/>Currently use: ${i.use}%<br/>Want to work with: ${i.want}%<br/><b>Interest gap: ${sign}${i.gap} percentage points</b>`;
          },
        },
        series: [
          { type: "column", name: "Currently use", color: CHART_COLORS[0], data: data.map((d) => d.use) },
          { type: "column", name: "Want to work with", color: CHART_COLORS[1], data: data.map((d) => d.want) },
        ],
      }),
    [data],
  );
  if (!data.length) return <EmptyChart label="No preference-vs-usage data." />;
  return <Chart options={options} containerProps={fill} />;
}
