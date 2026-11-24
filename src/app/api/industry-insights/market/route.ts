import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { fetchAllMarketRecords } from "@/lib/market/db";
import { resolveCareerMarket } from "@/data/market/resolver";


let cache: { at: number; records: Awaited<ReturnType<typeof fetchAllMarketRecords>> } | null = null;
const TTL = 5 * 60 * 1000;

/**
 * GET /api/industry-insights/market?role=<taxonomy role id>
 * Resolves Career Intelligence metrics from Supabase market_metrics.
 * Returns 503 when the DB layer is not configured or empty — callers fall
 * back to the bundled datasets; nothing is fabricated.
 */
export async function GET(req: NextRequest) {
  const role = req.nextUrl.searchParams.get("role") ?? "";
  if (!role || role.length > 120) {
    return NextResponse.json({ error: "Provide a 'role' query parameter." }, { status: 400 });
  }
  const client = createServiceClient();
  if (!client) {
    return NextResponse.json({ error: "Market database is not configured." }, { status: 503 });
  }
  try {
    if (!cache || Date.now() - cache.at > TTL) {
      const records = await fetchAllMarketRecords(client);
      if (!records.length) {
        return NextResponse.json({ error: "Market database is empty — run the import first." }, { status: 503 });
      }
      cache = { at: Date.now(), records };
    }
    return NextResponse.json({ roleId: role, origin: "supabase", market: resolveCareerMarket(role, cache.records) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Market read failed." }, { status: 502 });
  }
}
