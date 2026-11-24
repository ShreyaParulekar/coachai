import iloData from "./ilo_isco08_ind.json";
import { ROLE_MAPPINGS } from "./mappings";
import type { MetricRecord } from "./types";

/**
 * Occupation-level market data layer.
 *
 * Currently integrated: ILOSTAT employment by ISCO-08 MAJOR GROUP (1-digit)
 * for India — genuine occupational-group statistics, clearly labelled as
 * broader than any single role. Unit-level occupation data (PLFS NCO-2015
 * microdata, BLS OEWS, O*NET) is documented as pending in docs/DATA_SOURCES.md.
 */

export const ISCO08_MAJOR: Record<string, string> = {
  "1": "Managers",
  "2": "Professionals",
  "3": "Technicians and associate professionals",
  "4": "Clerical support workers",
  "5": "Services and sales workers",
  "6": "Skilled agricultural, forestry and fishery workers",
  "7": "Craft and related trades workers",
  "8": "Plant and machine operators and assemblers",
  "9": "Elementary occupations",
};

type IloSeries = { [year: string]: number };
const SERIES = (iloData as { data: Record<string, IloSeries> }).data;

/** ISCO-08 major group for a taxonomy role, derived from its verified unit code. */
export function iscoMajorGroupForRole(roleId: string): string | null {
  const isco = ROLE_MAPPINGS[roleId]?.classifications.find((c) => c.system === "isco-08")?.code;
  if (!isco) return null;
  const major = isco.trim()[0];
  return ISCO08_MAJOR[major] ? major : null;
}

/** Employment records for ALL ISCO-08 major groups (1–9), India — for market-level series. */
export function allOccupationGroupRecords(): MetricRecord[] {
  return Object.keys(ISCO08_MAJOR).flatMap((major) => occupationEmploymentRecordsForMajor(major));
}

function occupationEmploymentRecordsForMajor(major: string): MetricRecord[] {
  const series = SERIES[major];
  if (!series) return [];
  return Object.entries(series)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([year, value]) => ({
      id: `ilostat-occupation:employment:IN:isco08-${major}:${year}`,
      isco08: major,
      geo: "IN" as const,
      period: year,
      kind: "employment" as const,
      segment: ISCO08_MAJOR[major],
      value,
      unit: "thousands" as const,
      availability: "occupation" as const,
      sourceId: "ilostat-occupation" as const,
      method:
        "ILOSTAT employment by occupation (LFS), ISCO-08 major group. Occupational-group estimate, not a unit-level occupation count; modelled/compiled series, not raw PLFS microdata tabulation.",
      retrieved: "2026-11-22",
    }));
}

/** All employment observations for an ISCO-08 major group (India, annual, thousands). */
export function occupationEmploymentRecords(roleId: string): MetricRecord[] {
  const major = iscoMajorGroupForRole(roleId);
  if (!major) return [];
  return occupationEmploymentRecordsForMajor(major);
}

/** Mapping status summary for coverage reporting. */
export function occupationMappingCoverage() {
  const roleIds = Object.keys(ROLE_MAPPINGS);
  const withIsco = roleIds.filter((id) => ROLE_MAPPINGS[id].classifications.some((c) => c.system === "isco-08")).length;
  const withOccupationData = roleIds.filter((id) => iscoMajorGroupForRole(id) !== null).length;
  return { total: roleIds.length, withIsco08: withIsco, withOccupationData };
}
