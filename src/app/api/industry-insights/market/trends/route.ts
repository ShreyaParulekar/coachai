import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { fetchAllMarketRecords } from "@/lib/market/db";
import { METRIC_RECORDS } from "@/data/market/metrics";
import { trendRecords } from "@/data/market/trends";
import { sources } from "@/data/sources";
import type { MetricRecord } from "@/data/market/types";

/**
 * GET /api/industry-insights/market/trends
 * Market Trends payload: non-role metric records (industry employment,
 * ISCO occupation groups, WDI national indicators) for all geographies.
 *
 * The client filters by geography. `origin` reports where the data came
 * from — "supabase" (live DB) or "bundled" (checked-in snapshot fallback).
 * The UI must label the origin; nothing is silently substituted.
 */

const TTL = 5 * 60 * 1000;
let cache: { at: number; payload: TrendsPayload } | null = null;

export type TrendsPayload = {
  origin: "supabase" | "bundled";
  /** Set when origin is "bundled" because the DB read failed or returned
   *  nothing — distinguishes an infrastructure failure from genuinely
   *  unavailable metrics. */
  dbError?: string;
  fetchedAt: string;
  /** Oldest `retrieved` date across records — staleness signal. */
  oldestRetrieved: string | null;
  records: MetricRecord[];
  /** market_sources rows relevant to trend records. */
  sources: { id: string; title: string; publisher: string; url: string; retrieved?: string; published?: string; geography?: string; methodology?: string; license?: string }[];
};

const TREND_SOURCE_IDS = new Set([
  "ilostat-sector-employment",
  "ilostat-occupation-groups",
  "ilostat-occupation",
  "ilostat-plfs",
  "worldbank-services",
  "worldbank-unemployment",
  "worldbank-agriculture",
  "worldbank-industry",
  "worldbank-lfpr",
  "worldbank-youth-unemployment",
  "so-2025",
]);

function payloadFrom(records: MetricRecord[], origin: TrendsPayload["origin"]): TrendsPayload {
  const trends = trendRecords(records);
  const retrieved = trends.map((r) => r.retrieved).filter((d): d is string => !!d).sort();
  const usedSources = [...new Set(trends.map((r) => r.sourceId))].filter((id) => TREND_SOURCE_IDS.has(id));
  return {
    origin,
    fetchedAt: new Date().toISOString(),
    oldestRetrieved: retrieved[0] ?? null,
    records: trends,
    sources: usedSources.map((id) => {
      const s = sources[id as keyof typeof sources];
      return {
        id: s.id,
        title: s.title,
        publisher: s.publisher,
        url: s.url,
        retrieved: s.retrieved,
        published: s.published,
        geography: s.geography,
        methodology: s.methodology,
        license: s.license,
      };
    }),
  };
}

export async function GET() {
  if (cache && Date.now() - cache.at <= TTL) {
    return NextResponse.json(cache.payload);
  }
  const client = createServiceClient();
  if (client) {
    try {
      const records = await fetchAllMarketRecords(client);
      if (records.length) {
        const payload = payloadFrom(records, "supabase");
        cache = { at: Date.now(), payload };
        return NextResponse.json(payload);
      }
      // DB reachable but empty — still a degraded state, not "no data exists".
      const payload = { ...payloadFrom(METRIC_RECORDS, "bundled"), dbError: "market_metrics returned 0 rows — run the import" };
      cache = { at: Date.now(), payload };
      return NextResponse.json(payload);
    } catch (e) {
      // fall through to bundled snapshot — labelled, never silent
      const payload = {
        ...payloadFrom(METRIC_RECORDS, "bundled"),
        dbError: e instanceof Error ? e.message : "market_metrics read failed",
      };
      cache = { at: Date.now(), payload };
      return NextResponse.json(payload);
    }
  }
  const payload = { ...payloadFrom(METRIC_RECORDS, "bundled"), dbError: "Supabase service client is not configured" };
  cache = { at: Date.now(), payload };
  return NextResponse.json(payload);
}
