import type { SupabaseClient } from "@supabase/supabase-js";
import { METRIC_RECORDS } from "@/data/market/metrics";
import { sources } from "@/data/sources";
import type { MetricRecord } from "@/data/market/types";

/**
 * Market-data DB layer. All functions take an injected service client so
 * tests can mock it; callers must pass createServiceClient() (server only).
 */

export type MarketDbRow = Record<string, unknown>;

export function metricToRow(r: MetricRecord) {
  return {
    id: r.id,
    role_id: r.roleId ?? null,
    isco08: r.isco08 ?? null,
    esco: r.esco ?? null,
    isic4: r.isic4 ?? null,
    geo: r.geo,
    period: r.period,
    kind: r.kind,
    segment: r.segment ?? null,
    value: r.value,
    unit: r.unit,
    currency: r.currency ?? null,
    n: r.n ?? null,
    availability: r.availability,
    source_id: r.sourceId,
    method: r.method,
    published: r.published ?? null,
    retrieved: r.retrieved ?? null,
  };
}

export function rowToMetric(row: MarketDbRow): MetricRecord {
  return {
    id: String(row.id),
    roleId: (row.role_id as string) ?? undefined,
    isco08: (row.isco08 as string) ?? undefined,
    esco: (row.esco as string) ?? undefined,
    isic4: (row.isic4 as string) ?? undefined,
    geo: row.geo as MetricRecord["geo"],
    period: String(row.period),
    kind: row.kind as MetricRecord["kind"],
    segment: (row.segment as string) ?? undefined,
    value: row.value === null || row.value === undefined ? null : Number(row.value),
    unit: row.unit as MetricRecord["unit"],
    currency: (row.currency as MetricRecord["currency"]) ?? undefined,
    n: row.n === null || row.n === undefined ? undefined : Number(row.n),
    availability: row.availability as MetricRecord["availability"],
    sourceId: row.source_id as MetricRecord["sourceId"],
    method: String(row.method),
    published: (row.published as string) ?? undefined,
    retrieved: (row.retrieved as string) ?? undefined,
  };
}

/** All normalized records the pipeline can emit: survey/cohort/WB/industry + occupation groups. */
export function allMarketRecords(): MetricRecord[] {
  // India ISCO-08 occupation-group records are already inside METRIC_RECORDS
  // (allOccupationGroupRecords) — no per-role expansion needed.
  return METRIC_RECORDS;
}

/**
 * Record ids superseded by newer datasets — deleted on every import so the
 * table never serves stale duplicates. Currently: the single-year India-only
 * ILOSTAT employment snapshot replaced by the multi-country/multi-year
 * ilostat-sector-employment dataset (2026-11-23).
 */
export const SUPERSEDED_ID_PREFIXES = ["ilostat-plfs:employment:"] as const;

/**
 * Validates the full normalized record set BEFORE any write so a malformed
 * batch fails fast instead of leaving a misleading partial import. Checks:
 * deterministic unique ids, known source ids, non-empty method, sane units.
 */
export function validateMarketRecords(records: MetricRecord[], knownSourceIds: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const r of records) {
    if (!r.id || seen.has(r.id)) problems.push(`duplicate or empty id: ${r.id}`);
    seen.add(r.id);
    if (!knownSourceIds.has(r.sourceId)) problems.push(`${r.id}: unknown source_id ${r.sourceId}`);
    if (!r.method?.trim()) problems.push(`${r.id}: empty method`);
    if (!r.period) problems.push(`${r.id}: empty period`);
    if (r.value !== null && !Number.isFinite(r.value)) problems.push(`${r.id}: non-finite value`);
    if (r.kind === "salary_median" && r.value !== null && r.value <= 0) problems.push(`${r.id}: non-positive salary`);
  }
  return problems;
}

/** Dedupe by deterministic id — e.g. roles sharing an ISCO-08 major group or
 *  SO DevType emit identical records; import is idempotent on the id. */
export function dedupeMarketRecords(records: MetricRecord[]): MetricRecord[] {
  const seen = new Set<string>();
  return records.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
}

export async function importMarketData(client: SupabaseClient): Promise<{ upserted: number; deleted: number }> {
  // Dedupe first, then validate the ENTIRE batch before touching the database —
  // a bad record must not leave sources/metrics partially updated.
  const batch = dedupeMarketRecords(allMarketRecords());
  const problems = validateMarketRecords(batch, new Set(Object.keys(sources)));
  if (problems.length) {
    const msg = `market import validation failed (${problems.length} problems): ${problems.slice(0, 5).join("; ")}`;
    await client.from("market_import_runs").insert({
      dataset: "metric-records",
      records_upserted: 0,
      note: `FAILED validation — ${msg}`,
    });
    throw new Error(msg);
  }

  // Remove superseded rows first (idempotent — no-op once clean).
  let deleted = 0;
  for (const prefix of SUPERSEDED_ID_PREFIXES) {
    const { data, error } = await client.from("market_metrics").delete().like("id", `${prefix}%`).select("id");
    if (error) throw new Error(`market_metrics cleanup failed: ${error.message}`);
    deleted += data?.length ?? 0;
  }

  // Sources first (FK dependency). Only sources actually referenced by the
  // metric batch are written — src/data/sources.ts also holds Entrance
  // Roadmap exam sources, which must never land in market_sources.
  const usedSourceIds = new Set<string>(batch.map((r) => r.sourceId));
  const sourceRows = Object.values(sources)
    .filter((s) => usedSourceIds.has(s.id))
    .map((s) => ({
      id: s.id,
      title: s.title,
      publisher: s.publisher,
      url: s.url,
      kind: s.kind,
      retrieved: s.retrieved ?? null,
      published: s.published ?? null,
      geography: s.geography ?? null,
      methodology: s.methodology ?? null,
      license: s.license ?? null,
    }));
  const { error: srcErr } = await client.from("market_sources").upsert(sourceRows, { onConflict: "id" });
  if (srcErr) throw new Error(`market_sources upsert failed: ${srcErr.message}`);

  // Dedupe by deterministic id — e.g. roles sharing an ISCO-08 major group
  // emit the same occupation-level records.
  const rows = batch.map(metricToRow);
  // Upsert in chunks; deterministic ids make re-imports idempotent.
  const CHUNK = 500;
  let upserted = 0;
  try {
    for (let i = 0; i < rows.length; i += CHUNK) {
      const { error, count } = await client
        .from("market_metrics")
        .upsert(rows.slice(i, i + CHUNK), { onConflict: "id", count: "exact" });
      if (error) throw new Error(`market_metrics upsert failed: ${error.message}`);
      upserted += count ?? rows.slice(i, i + CHUNK).length;
    }
  } catch (e) {
    // Record the failure so market_import_runs shows the run did NOT complete —
    // never leave a silent partial state looking successful.
    await client.from("market_import_runs").insert({
      dataset: "metric-records",
      records_upserted: upserted,
      note: `FAILED mid-import after ${upserted} rows — ${e instanceof Error ? e.message : String(e)}`,
    });
    throw e;
  }
  await client.from("market_import_runs").insert({
    dataset: "metric-records",
    records_upserted: upserted,
    note: `idempotent upsert on deterministic record id; removed ${deleted} superseded rows`,
  });
  return { upserted, deleted };
}

const PAGE = 1000;

/**
 * Reads ALL market_metrics rows. PostgREST caps a single response at 1000
 * rows, so we paginate with .range() — a plain select("*") silently truncated
 * the expanded multi-country dataset (found 2026-11-23).
 */
export async function fetchAllMarketRecords(client: SupabaseClient): Promise<MetricRecord[]> {
  const out: MetricRecord[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await client
      .from("market_metrics")
      .select("*")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`market_metrics read failed: ${error.message}`);
    const rows = data ?? [];
    out.push(...rows.map(rowToMetric));
    if (rows.length < PAGE) return out;
  }
}
