/**
 * Entrance Roadmap source monitor.
 *
 * Checks every official exam source (sources.ts kind === "official", plus each
 * exam's officialUrl) for reachability, redirects, ETag/Last-Modified and a
 * content hash, then classifies each as ok | changed | broken | redirect | new
 * against the previous run's state.
 *
 * It NEVER rewrites exam data — output is a review signal only. Human-verified
 * updates to src/data/exams.ts remain the source of truth.
 *
 * Usage:
 *   node scripts/exams/check_sources.ts [--state <path>] [--out <path>]
 *     [--supabase] [--strict]
 *
 * State: latest result per source is kept in a JSON file (default
 * scripts/exams/.source-check-state.json, gitignored) and, with --supabase and
 * SUPABASE_SERVICE_ROLE_KEY + NEXT_PUBLIC_SUPABASE_URL set, appended to
 * public.exam_source_checks (RLS: service-role only).
 *
 * Exit code: 0 normally; 1 with --strict when any source is broken or changed.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { exams } from "../../src/data/exams.ts";
import { sources } from "../../src/data/sources.ts";

export type CheckResult = "ok" | "changed" | "broken" | "redirect" | "new";

export type SourceCheck = {
  sourceId: string;
  url: string;
  checkedAt: string;
  httpStatus: number | null;
  finalUrl: string | null;
  etag: string | null;
  lastModified: string | null;
  contentHash: string | null;
  bytes: number | null;
  result: CheckResult;
  note?: string;
};

type PrevState = Pick<SourceCheck, "httpStatus" | "finalUrl" | "etag" | "lastModified" | "contentHash" | "result">;

const TIMEOUT_MS = 20_000;
const MAX_BODY_BYTES = 20 * 1024 * 1024;
const CONCURRENCY = 5;

/** Official exam sources: every 'official' kind entry plus each exam's own
 *  officialUrl. Deduped by URL — the same page may back both a source record
 *  and an exam's officialUrl. */
export function monitoredUrls(): { sourceId: string; url: string }[] {
  const byUrl = new Map<string, string>();
  for (const s of Object.values(sources)) {
    if (s.kind === "official") byUrl.set(s.url, s.id);
  }
  for (const e of exams) {
    if (!byUrl.has(e.officialUrl)) byUrl.set(e.officialUrl, `exam:${e.slug}`);
  }
  return [...byUrl.entries()].map(([url, sourceId]) => ({ sourceId, url }));
}

async function sha256(buf: ArrayBuffer): Promise<string> {
  return createHash("sha256").update(Buffer.from(buf)).digest("hex");
}

export async function fetchSource(
  sourceId: string,
  url: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SourceCheck> {
  const base: SourceCheck = {
    sourceId,
    url,
    checkedAt: new Date().toISOString(),
    httpStatus: null,
    finalUrl: null,
    etag: null,
    lastModified: null,
    contentHash: null,
    bytes: null,
    result: "broken",
  };
  try {
    const res = await fetchImpl(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      // Browser-like headers: several official portals (e.g. nta.nic.in) return
      // 403 to bare bot user-agents. This is a reachability check, not scraping.
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf;q=0.9,*/*;q=0.8",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    base.httpStatus = res.status;
    base.finalUrl = res.url || null;
    base.etag = res.headers.get("etag");
    base.lastModified = res.headers.get("last-modified");
    const len = Number(res.headers.get("content-length") ?? 0);
    if (len > MAX_BODY_BYTES) {
      base.note = `body too large to hash (${len} bytes); headers only`;
      return { ...base, result: res.status >= 400 ? "broken" : "ok" };
    }
    const buf = await res.arrayBuffer();
    base.bytes = buf.byteLength;
    base.contentHash = await sha256(buf);
    if (res.status >= 400) {
      base.note = `HTTP ${res.status}`;
      return base;
    }
    return base;
  } catch (e) {
    base.note = e instanceof Error ? `${e.name}: ${e.message}`.slice(0, 200) : "fetch failed";
    return base;
  }
}

/** Classify a fresh check against the previous recorded state for the same source. */
export function classify(check: SourceCheck, prev: PrevState | undefined): SourceCheck {
  if (check.httpStatus === null || (check.httpStatus ?? 0) >= 400) return { ...check, result: "broken" };
  if (!prev) return { ...check, result: "new" };
  const contentChanged =
    check.contentHash !== prev.contentHash ||
    (check.etag && prev.etag && check.etag !== prev.etag) ||
    (check.lastModified && prev.lastModified && check.lastModified !== prev.lastModified);
  const redirected = check.finalUrl !== null && check.finalUrl !== check.url && check.finalUrl !== prev.finalUrl;
  if (contentChanged) return { ...check, result: "changed" };
  if (redirected) return { ...check, result: "redirect" };
  if (check.finalUrl !== prev.finalUrl) return { ...check, result: "changed" };
  return { ...check, result: "ok" };
}

async function mapLimit<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    }),
  );
  return out;
}

type StateFile = Record<string, PrevState>;

function loadState(path: string): StateFile {
  try {
    return JSON.parse(readFileSync(path, "utf8")) as StateFile;
  } catch {
    return {};
  }
}

function saveState(path: string, state: StateFile) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(state, null, 2) + "\n");
}

async function supabasePrev(client: { from: (t: string) => unknown }): Promise<StateFile> {
  // Latest row per source_id from public.exam_source_checks.
  const sb = client as {
    from: (t: string) => {
      select: (c: string) => {
        order: (c: string, o: { ascending: boolean }) => Promise<{ data: Record<string, unknown>[] | null }>;
      };
    };
  };
  const { data } = await sb.from("exam_source_checks").select("*").order("checked_at", { ascending: false });
  const state: StateFile = {};
  for (const row of data ?? []) {
    const id = String(row.source_id);
    if (state[id]) continue; // rows are newest-first
    state[id] = {
      httpStatus: row.http_status as number | null,
      finalUrl: row.final_url as string | null,
      etag: row.etag as string | null,
      lastModified: row.last_modified as string | null,
      contentHash: row.content_hash as string | null,
      result: row.result as CheckResult,
    };
  }
  return state;
}

function argValue(flag: string): string | undefined {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const statePath = resolve(argValue("--state") ?? `${here}/.source-check-state.json`);
  const outPath = argValue("--out");
  const useSupabase = process.argv.includes("--supabase");
  const strict = process.argv.includes("--strict");

  let prev: StateFile = loadState(statePath);
  type SbClient = {
    from: (t: string) => {
      select: (c: string) => {
        order: (c: string, o: { ascending: boolean }) => Promise<{ data: Record<string, unknown>[] | null }>;
      };
      insert: (r: unknown) => Promise<{ error: { message: string } | null }>;
    };
  };
  let sb: SbClient | null = null;
  if (useSupabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      console.error("--supabase requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
      process.exit(2);
    }
    const { createClient } = await import("@supabase/supabase-js");
    const client = createClient(url, key, { auth: { persistSession: false } });
    prev = await supabasePrev(client as unknown as SbClient);
    sb = client as unknown as SbClient;
  }

  const targets = monitoredUrls();
  console.log(`Checking ${targets.length} official exam sources…`);
  const raw = await mapLimit(targets, CONCURRENCY, async ({ sourceId, url }) => {
    const check = await fetchSource(sourceId, url);
    return classify(check, prev[sourceId]);
  });

  const counts = raw.reduce<Record<string, number>>((a, r) => ({ ...a, [r.result]: (a[r.result] ?? 0) + 1 }), {});
  const attention = raw.filter((r) => r.result !== "ok");

  const report = { checkedAt: new Date().toISOString(), counts, results: raw };
  const json = JSON.stringify(report, null, 2);
  if (outPath) {
    writeFileSync(resolve(outPath), json + "\n");
    console.log(`Report written to ${outPath}`);
  } else {
    console.log(json);
  }

  if (sb) {
    const rows = raw.map((r) => ({
      source_id: r.sourceId,
      url: r.url,
      checked_at: r.checkedAt,
      http_status: r.httpStatus,
      final_url: r.finalUrl,
      etag: r.etag,
      last_modified: r.lastModified,
      content_hash: r.contentHash,
      bytes: r.bytes,
      result: r.result,
      note: r.note ?? null,
    }));
    const { error } = await sb.from("exam_source_checks").insert(rows);
    if (error) console.error(`exam_source_checks insert failed: ${error.message}`);
    else console.log(`Recorded ${raw.length} checks in exam_source_checks`);
  } else {
    const next: StateFile = {};
    for (const r of raw) {
      next[r.sourceId] = {
        httpStatus: r.httpStatus,
        finalUrl: r.finalUrl,
        etag: r.etag,
        lastModified: r.lastModified,
        contentHash: r.contentHash,
        result: r.result,
      };
    }
    saveState(statePath, next);
    console.log(`State saved to ${statePath}`);
  }

  console.log(
    `\nSummary: ${Object.entries(counts)
      .map(([k, v]) => `${k}=${v}`)
      .join(" ")}`,
  );
  for (const r of attention) {
    console.log(`  ${r.result.toUpperCase().padEnd(8)} ${r.sourceId} ${r.url} ${r.note ? `(${r.note})` : ""}`);
  }

  if (strict && attention.length) process.exit(1);
}

const invokedAsScript = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invokedAsScript) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
