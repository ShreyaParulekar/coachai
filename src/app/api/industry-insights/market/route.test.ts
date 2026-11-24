import { describe, expect, it, vi, beforeEach } from "vitest";
import { GET } from "./route";
import { POST } from "./import/route";
import { NextRequest } from "next/server";
import { resolveCareerMarket } from "@/data/market/resolver";
import { METRIC_RECORDS } from "@/data/market/metrics";

const records = METRIC_RECORDS;

const dbRows = records.map((r) => ({
  id: r.id, role_id: r.roleId ?? null, isco08: r.isco08 ?? null, esco: r.esco ?? null,
  isic4: r.isic4 ?? null, geo: r.geo, period: r.period, kind: r.kind,
  segment: r.segment ?? null, value: r.value, unit: r.unit, currency: r.currency ?? null,
  n: r.n ?? null, availability: r.availability, source_id: r.sourceId,
  method: r.method, published: r.published ?? null, retrieved: r.retrieved ?? null,
}));

vi.mock("@/lib/supabase/server", () => ({
  createServiceClient: vi.fn(() => ({
    from: () => ({
      select: () => ({
        order: () => ({
          range: (from: number, to: number) =>
            Promise.resolve({ data: dbRows.slice(from, to + 1), error: null }),
        }),
      }),
      upsert: () => Promise.resolve({ error: null, count: 1 }),
      insert: () => Promise.resolve({ error: null }),
    }),
  })),
}));

const req = (url: string, init?: ConstructorParameters<typeof NextRequest>[1]) => new NextRequest(new URL(url), init);

describe("GET /api/industry-insights/market", () => {
  beforeEach(() => vi.clearAllMocks());

  it("resolves a role from DB records identically to the bundled resolver", async () => {
    const res = await GET(req("http://x/api/industry-insights/market?role=frontend-developer"));
    expect(res.status).toBe(200);
    const j = await res.json();
    const expected = resolveCareerMarket("frontend-developer", records);
    expect(j.market.salary.state).toBe(expected.salary.state);
    expect(j.market.employment.state).toBe(expected.employment.state);
    expect(j.market.occupation.state).toBe(expected.occupation.state);
  });

  it("rejects missing role param", async () => {
    const res = await GET(req("http://x/api/industry-insights/market"));
    expect(res.status).toBe(400);
  });
});

describe("POST /api/industry-insights/market/import", () => {
  it("is disabled without MARKET_IMPORT_KEY", async () => {
    const res = await POST(req("http://x/api/industry-insights/market/import", { method: "POST" }));
    expect([403, 404]).toContain(res.status);
  });
});
