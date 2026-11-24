#!/usr/bin/env node
/**
 * Fetch World Bank WDI labour indicators for a fixed country set and write
 * src/data/generated/worldbank-global-labour.json.
 *
 * Usage: node scripts/data/fetch_wdi_global.mjs
 * Reproducible refresh — re-run to update the snapshot, then regenerate
 * MetricRecords via the app import (metrics.ts reads this file).
 *
 * Source: https://api.worldbank.org/v2 (CC BY 4.0). Modelled ILO estimates —
 * country-level indicators, NOT occupational or industry statistics.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../../src/data/generated/worldbank-global-labour.json");

/** ISO3 (WDI) -> ISO2 (our geo code) + display name. */
export const COUNTRIES = {
  IND: { iso2: "IN", name: "India" },
  USA: { iso2: "US", name: "United States" },
  CHN: { iso2: "CN", name: "China" },
  JPN: { iso2: "JP", name: "Japan" },
  DEU: { iso2: "DE", name: "Germany" },
  GBR: { iso2: "GB", name: "United Kingdom" },
  FRA: { iso2: "FR", name: "France" },
  BRA: { iso2: "BR", name: "Brazil" },
  CAN: { iso2: "CA", name: "Canada" },
  AUS: { iso2: "AU", name: "Australia" },
  KOR: { iso2: "KR", name: "South Korea" },
  IDN: { iso2: "ID", name: "Indonesia" },
  NGA: { iso2: "NG", name: "Nigeria" },
  ZAF: { iso2: "ZA", name: "South Africa" },
};

const INDICATORS = {
  agriculture_share: {
    code: "SL.AGR.EMPL.ZS",
    label: "Employment in agriculture (% of total employment), modelled ILO estimate",
    unit: "pct",
  },
  industry_share: {
    code: "SL.IND.EMPL.ZS",
    label: "Employment in industry (% of total employment), modelled ILO estimate",
    unit: "pct",
  },
  services_share: {
    code: "SL.SRV.EMPL.ZS",
    label: "Employment in services (% of total employment), modelled ILO estimate",
    unit: "pct",
  },
  unemployment_rate: {
    code: "SL.UEM.TOTL.ZS",
    label: "Unemployment, total (% of total labour force), modelled ILO estimate",
    unit: "pct",
  },
  labour_force_participation: {
    code: "SL.TLF.CACT.ZS",
    label: "Labour force participation rate, total (% of population ages 15+), modelled ILO estimate",
    unit: "pct",
  },
  youth_unemployment: {
    code: "SL.UEM.1524.ZS",
    label: "Unemployment rate, youth total (% of youth labour force), modelled ILO estimate",
    unit: "pct",
  },
};

const START = 2010;
const END = 2025;
const iso3 = Object.keys(COUNTRIES).join(";");

async function fetchIndicator(ind) {
  const url = `https://api.worldbank.org/v2/country/${iso3}/indicator/${ind.code}?format=json&date=${START}:${END}&per_page=20000`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`WDI ${ind.code}: HTTP ${res.status}`);
  const json = await res.json();
  if (!Array.isArray(json) || !Array.isArray(json[1])) throw new Error(`WDI ${ind.code}: unexpected payload`);
  /** @type {Record<string, {year:number,value:number}[]>} */
  const byCountry = {};
  for (const r of json[1]) {
    if (r.value === null || r.value === undefined) continue;
    const c = COUNTRIES[r.countryiso3code];
    if (!c) continue;
    (byCountry[c.iso2] ??= []).push({ year: Number(r.date), value: Number(r.value) });
  }
  for (const pts of Object.values(byCountry)) pts.sort((a, b) => a.year - b.year);
  return byCountry;
}

const series = {};
for (const [key, ind] of Object.entries(INDICATORS)) {
  series[key] = { ...ind, countries: await fetchIndicator(ind) };
  const n = Object.values(series[key].countries).reduce((a, p) => a + p.length, 0);
  console.log(`${key}: ${n} observations`);
}

const snapshot = {
  retrieved: new Date().toISOString().slice(0, 10),
  source: "World Bank WDI API",
  note: "Modelled ILO estimates at country level. Comparable definitions across countries; not occupational or industry statistics. China has no ILOSTAT LFS series in our sector-employment dataset.",
  countries: Object.fromEntries(Object.values(COUNTRIES).map((c) => [c.iso2, c.name])),
  series,
};
writeFileSync(OUT, JSON.stringify(snapshot, null, 1) + "\n");
console.log(`wrote ${OUT}`);
