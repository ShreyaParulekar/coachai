#!/usr/bin/env node
/**
 * Fetch Jooble job-posting counts for every SkillLens career role (India)
 * and write src/data/generated/jooble-hiring-india.json.
 *
 * Usage: JOOBLE_API_KEY=... node scripts/data/fetch_jooble_hiring.mjs [--resume]
 *
 * Jooble is a licensed job-search API; only aggregate `totalCount` values are
 * stored — no job listings, descriptions or application URLs are kept.
 * `totalCount` = postings matching the role TITLE as a keyword search in India —
 * posting volume at one aggregator at fetch time. It is NOT total vacancies,
 * NOT an employment count and NOT a hiring rate. Counts depend on query phrasing.
 * Resumable: re-running skips roles already present in the output file.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const DIR = dirname(fileURLToPath(import.meta.url));
const TAXONOMY = join(DIR, "../../src/data/skilllens/taxonomy.ts");
const MAPPINGS = join(DIR, "../../src/data/market/mappings.ts");
const OUT = join(DIR, "../../src/data/generated/jooble-hiring-india.json");

const KEY = process.env.JOOBLE_API_KEY;
if (!KEY) {
  console.error("JOOBLE_API_KEY is required");
  process.exit(1);
}

/** Parse RoleTuple entries: ["role-id", "Title", "summary", ...] from taxonomy.ts. */
function roleTitles() {
  const src = readFileSync(TAXONOMY, "utf8");
  const map = new Map();
  const re = /\[\s*"([a-z0-9-]+)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src))) map.set(m[1], m[2]);
  return map;
}

function mappedIds() {
  const src = readFileSync(MAPPINGS, "utf8");
  return new Set([...src.matchAll(/^\s*'([a-z0-9-]+)':\s*\{/gm)].map((m) => m[1]));
}

const titles = roleTitles();
const ids = [...mappedIds()].filter((id) => titles.has(id));
console.log(`roles with title+mapping: ${ids.length}`);

const out = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { retrieved: null, roles: {} };
const done = new Set(Object.keys(out.roles));
const todo = ids.filter((id) => !done.has(id));
console.log(`already fetched: ${done.size}, remaining: ${todo.length}`);

const sleep = (ms) => new Promise((s) => setTimeout(s, ms));
let ok = 0,
  fail = 0;

for (const id of todo) {
  const title = titles.get(id);
  try {
    const res = await fetch(`https://jooble.org/api/${KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keywords: title, location: "India" }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = await res.json();
    out.roles[id] = {
      title,
      query: title,
      totalCount: typeof j.totalCount === "number" ? j.totalCount : null,
      returned: Array.isArray(j.jobs) ? j.jobs.length : 0,
      error: null,
    };
    ok++;
  } catch (e) {
    out.roles[id] = { title, query: title, totalCount: null, returned: 0, error: String(e.message ?? e) };
    fail++;
  }
  if ((ok + fail) % 25 === 0) {
    out.retrieved = new Date().toISOString().slice(0, 10);
    writeFileSync(OUT, JSON.stringify(out));
    console.log(`${ok + fail}/${todo.length} (ok ${ok}, fail ${fail})`);
  }
  await sleep(350);
}
out.retrieved = new Date().toISOString().slice(0, 10);
writeFileSync(OUT, JSON.stringify(out));
console.log(`DONE ok=${ok} fail=${fail} total=${Object.keys(out.roles).length}`);
