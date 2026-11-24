#!/usr/bin/env node
/**
 * Fetch ILOSTAT employment by economic activity (ISIC Rev.4 sections) for a
 * fixed country set via the SDMX REST API and write
 * src/data/generated/ilostat-sector-employment.json.
 *
 * Usage: node scripts/data/fetch_ilostat_global.mjs
 *
 * Source: https://sdmx.ilo.org/rest/data/ILO,DF_EMP_TEMP_SEX_ECO_NB,1.0
 * (ILOSTAT terms of use — attribution). Values are thousands of employed
 * persons, all persons aged 15+ (age coverage varies by country source —
 * see OBS_STATUS/NOTE_SOURCE in raw CSV). Classification: ISIC Rev.4
 * sections A–T (+U where published). China has no LFS series in this
 * dataflow (404) and is excluded.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../src/data/generated/ilostat-sector-employment.json",
);

/** ILOSTAT REF_AREA (ISO3) -> our geo code (ISO2) + name. */
export const COUNTRIES = {
  IND: { iso2: "IN", name: "India" },
  USA: { iso2: "US", name: "United States" },
  GBR: { iso2: "GB", name: "United Kingdom" },
  DEU: { iso2: "DE", name: "Germany" },
  JPN: { iso2: "JP", name: "Japan" },
  FRA: { iso2: "FR", name: "France" },
  BRA: { iso2: "BR", name: "Brazil" },
  CAN: { iso2: "CA", name: "Canada" },
  AUS: { iso2: "AU", name: "Australia" },
  KOR: { iso2: "KR", name: "South Korea" },
  IDN: { iso2: "ID", name: "Indonesia" },
  NGA: { iso2: "NG", name: "Nigeria" },
  ZAF: { iso2: "ZA", name: "South Africa" },
};

const START = 2015;
const DATAFLOW = "ILO,DF_EMP_TEMP_SEX_ECO_NB,1.0";
/** Second dataflow: employment by ISCO-08 major group (1-digit) — same countries. */
const DATAFLOW_OCC = "ILO,DF_EMP_TEMP_SEX_OCU_NB,1.0";
const OUT_OCC = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../src/data/generated/ilostat-occupation-groups.json",
);

/** ISIC Rev.4 section metadata (names shared across countries). */
export const SECTIONS = {
  A: { name: "Agriculture, forestry and fishing", sector: "Agriculture" },
  B: { name: "Mining and quarrying", sector: "Industry" },
  C: { name: "Manufacturing", sector: "Industry" },
  D: { name: "Electricity, gas, steam and air conditioning", sector: "Industry" },
  E: { name: "Water supply, sewerage and waste management", sector: "Industry" },
  F: { name: "Construction", sector: "Industry" },
  G: { name: "Wholesale and retail trade; repair of vehicles", sector: "Services" },
  H: { name: "Transportation and storage", sector: "Services" },
  I: { name: "Accommodation and food services", sector: "Services" },
  J: { name: "Information and communication", sector: "Services" },
  K: { name: "Financial and insurance activities", sector: "Services" },
  L: { name: "Real estate activities", sector: "Services" },
  M: { name: "Professional, scientific and technical activities", sector: "Services" },
  N: { name: "Administrative and support services", sector: "Services" },
  O: { name: "Public administration and defence", sector: "Services" },
  P: { name: "Education", sector: "Services" },
  Q: { name: "Human health and social work", sector: "Services" },
  R: { name: "Arts, entertainment and recreation", sector: "Services" },
  S: { name: "Other service activities", sector: "Services" },
  T: { name: "Households as employers", sector: "Services" },
  U: { name: "Activities of extra-territorial organisations", sector: "Services" },
};

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const header = lines[0].split(",");
  const idx = Object.fromEntries(header.map((h, i) => [h, i]));
  const rows = [];
  for (const line of lines.slice(1)) {
    // naive CSV split is safe here: SDMX csv fields contain no commas
    const cells = line.split(",");
    rows.push(cells);
  }
  return { idx, rows };
}

// The ILOSTAT SDMX endpoint rejects Node's fetch client (HTTP 500); curl works.
function curlGet(url) {
  try {
    return execFileSync("curl", ["-sf", "--max-time", "60", url], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return null;
  }
}

async function fetchCountry(iso3, dataflow = DATAFLOW) {
  const url = `https://sdmx.ilo.org/rest/data/${dataflow}/${iso3}.A..SEX_T.?startPeriod=${START}&format=csv`;
  let text = null;
  for (let attempt = 0; attempt < 3 && text === null; attempt++) {
    text = curlGet(url);
    if (text === null) await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
  }
  if (text === null) return null; // 404 (no series) or persistent failure
  const { idx, rows } = parseCsv(text);
  const isOcc = dataflow === DATAFLOW_OCC;
  const prefix = isOcc ? "OCU_ISCO08_" : "ECO_ISIC4_";
  /** @type {Record<string, Record<number, number>>} group -> year -> thousands */
  const data = {};
  for (const cells of rows) {
    const eco = cells[idx.ECO] ?? cells[idx.OCU]; // sector dataflow uses ECO, occupation dataflow uses OCU
    if (!eco || !eco.startsWith(prefix)) continue;
    const code = eco.slice(prefix.length);
    if (code === "TOTAL") {
      data.TOTAL ??= {};
      data.TOTAL[Number(cells[idx.TIME_PERIOD])] = Number(cells[idx.OBS_VALUE]);
      continue;
    }
    if (!isOcc && !SECTIONS[code]) continue; // skip non-section ISIC codes (e.g. U handled above)
    data[code] ??= {};
    data[code][Number(cells[idx.TIME_PERIOD])] = Number(cells[idx.OBS_VALUE]);
  }
  return data;
}

const countries = {};
for (const [iso3, meta] of Object.entries(COUNTRIES)) {
  const data = await fetchCountry(iso3);
  if (!data || !Object.keys(data).length) {
    console.log(`${iso3}: no data`);
    continue;
  }
  countries[meta.iso2] = { iso3, name: meta.name, data };
  const years = Object.values(data).flatMap((s) => Object.keys(s)).map(Number);
  console.log(`${iso3} (${meta.iso2}): ${Object.keys(data).length} series, ${Math.min(...years)}–${Math.max(...years)}`);
}

const snapshot = {
  retrieved: new Date().toISOString().slice(0, 10),
  source: "ILOSTAT SDMX API",
  dataflow: DATAFLOW,
  unit: "thousands of employed persons",
  note: "Employment by ISIC Rev.4 section, all persons, annual. Processed by ILO from national labour force surveys (India: PLFS). Section-level classification — industry, not occupation. Canada and South Africa publish no ISIC4-section breakdown in this dataflow and are excluded. Coverage and reference periods vary by country; check per-country year ranges before comparing.",
  countries,
};
writeFileSync(OUT, JSON.stringify(snapshot, null, 1) + "\n");
console.log(`wrote ${OUT}`);

/* ---------------- ISCO-08 major-group employment ---------------- */

const occCountries = {};
for (const [iso3, meta] of Object.entries(COUNTRIES)) {
  const data = await fetchCountry(iso3, DATAFLOW_OCC);
  if (!data || !Object.keys(data).length) {
    console.log(`${iso3} occ: no data`);
    continue;
  }
  occCountries[meta.iso2] = { iso3, name: meta.name, data };
  const years = Object.values(data).flatMap((s) => Object.keys(s)).map(Number);
  console.log(`${iso3} occ (${meta.iso2}): ${Object.keys(data).length} groups, ${Math.min(...years)}–${Math.max(...years)}`);
}

const occSnapshot = {
  retrieved: new Date().toISOString().slice(0, 10),
  source: "ILOSTAT SDMX API",
  dataflow: DATAFLOW_OCC,
  unit: "thousands of employed persons",
  classification: "ISCO-08 major group (1-digit)",
  note: "Employment by ISCO-08 major group, all persons, annual — occupational-group level, not unit-level occupations. Processed by ILO from national labour force surveys.",
  countries: occCountries,
};
writeFileSync(OUT_OCC, JSON.stringify(occSnapshot, null, 1) + "\n");
console.log(`wrote ${OUT_OCC}`);
