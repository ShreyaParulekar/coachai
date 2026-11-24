import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { importMarketData } from "@/lib/market/db";
import { getServerEnv } from "@/lib/env";


/**
 * POST /api/industry-insights/market/import
 * Idempotent upsert of all normalized market records + sources into Supabase.
 * Guarded by MARKET_IMPORT_KEY (server env). Disabled when unset.
 */
export async function POST(req: NextRequest) {
  const key = getServerEnv().MARKET_IMPORT_KEY;
  if (!key) return NextResponse.json({ error: "Import is not configured." }, { status: 404 });
  if (req.headers.get("x-market-import-key") !== key) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  const client = createServiceClient();
  if (!client) return NextResponse.json({ error: "Market database is not configured." }, { status: 503 });
  try {
    const result = await importMarketData(client);
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Import failed." }, { status: 500 });
  }
}
