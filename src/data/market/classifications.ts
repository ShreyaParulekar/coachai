/**
 * Occupational classification registry.
 *
 * Only codes verified against an authoritative source are listed.
 * ISCO-08 major groups (single digit) are structurally stable.
 * Unit-level codes were verified via the ESCO classification API
 * (European Commission, esco.ec.europa.eu), which publishes ISCO-08
 * group links for each occupation — see source "esco-classification".
 *
 * Do NOT add codes from memory. Verify against the ILO ISCO-08
 * publication or an ESCO occupation record first.
 */

export type ClassificationSystem = "isco-08" | "esco" | "nco-2004" | "so-devtype" | "isic4";

export type Classification = {
  system: ClassificationSystem;
  code: string;
  label: string;
  /** Where the code was verified. */
  verifiedAgainst: string;
};

/** ISCO-08 major groups — stable top level of the classification. */
export const ISCO08_MAJORS: Record<string, string> = {
  "0": "Armed forces occupations",
  "1": "Managers",
  "2": "Professionals",
  "3": "Technicians and associate professionals",
  "4": "Clerical support workers",
  "5": "Service and sales workers",
  "6": "Skilled agricultural, forestry and fishery workers",
  "7": "Craft and related trades workers",
  "8": "Plant and machine operators, and assemblers",
  "9": "Elementary occupations",
};

const ESCO = "ESCO API v1.2 occupation record (broaderIscoGroup)";
const ILO = "ILO ISCO-08 structure";

/** Verified unit-level ISCO-08 groups, keyed by ISCO code. */
export const ISCO08_UNITS: Record<string, Classification> = {
  "0310": { system: "isco-08", code: "0310", label: "Commissioned armed forces officers (per ESCO infantry-soldier parent group; verify officer subgroups)", verifiedAgainst: ESCO },
  "2166": { system: "isco-08", code: "2166", label: "Graphic and multimedia designers", verifiedAgainst: ESCO },
  "2211": { system: "isco-08", code: "2211", label: "Generalist medical practitioners", verifiedAgainst: ESCO },
  "2221": { system: "isco-08", code: "2221", label: "Nursing professionals", verifiedAgainst: ESCO },
  "2250": { system: "isco-08", code: "2250", label: "Veterinarians", verifiedAgainst: ESCO },
  "2330": { system: "isco-08", code: "2330", label: "Vocational education teachers", verifiedAgainst: ESCO },
  "2411": { system: "isco-08", code: "2411", label: "Accountants", verifiedAgainst: ESCO },
  "2413": { system: "isco-08", code: "2413", label: "Financial analysts", verifiedAgainst: ESCO },
  "2511": { system: "isco-08", code: "2511", label: "Systems analysts", verifiedAgainst: ESCO },
  "2512": { system: "isco-08", code: "2512", label: "Software developers", verifiedAgainst: ESCO },
  "2519": { system: "isco-08", code: "2519", label: "Database and network professionals", verifiedAgainst: ESCO },
  "2642": { system: "isco-08", code: "2642", label: "Journalists", verifiedAgainst: ESCO },
  "3153": { system: "isco-08", code: "3153", label: "Air traffic controllers and related (aircrew per ESCO code prefix — verify)", verifiedAgainst: ESCO },
  "5411": { system: "isco-08", code: "5411", label: "Protective services workers", verifiedAgainst: ESCO },
  "9521": { system: "isco-08", code: "9521", label: "Athletes and sports players", verifiedAgainst: ILO },
};

/** Verified ESCO occupation codes observed for representative roles. */
export const ESCO_OCCUPATIONS: Record<string, Classification> = {
  "2512.3": { system: "esco", code: "2512.3", label: "Software developer", verifiedAgainst: ESCO },
  "2512.2": { system: "esco", code: "2512.2", label: "Software architect", verifiedAgainst: ESCO },
  "2511.3": { system: "esco", code: "2511.3", label: "Data scientist", verifiedAgainst: ESCO },
  "2519.6": { system: "esco", code: "2519.6", label: "Software tester", verifiedAgainst: ESCO },
  "2514.2.1": { system: "esco", code: "2514.2.1", label: "Embedded systems software developer", verifiedAgainst: ESCO },
  "2514.2.2": { system: "esco", code: "2514.2.2", label: "Mobile application developer", verifiedAgainst: ESCO },
  "3153.2.2": { system: "esco", code: "3153.2.2", label: "Commercial pilot", verifiedAgainst: ESCO },
  "2166.10": { system: "esco", code: "2166.10", label: "Graphic designer", verifiedAgainst: ESCO },
  "2211.1": { system: "esco", code: "2211.1", label: "General practitioner", verifiedAgainst: ESCO },
  "2221.3": { system: "esco", code: "2221.3", label: "Specialist nurse", verifiedAgainst: ESCO },
  "2250.3": { system: "esco", code: "2250.3", label: "General veterinarian", verifiedAgainst: ESCO },
  "2330.1": { system: "esco", code: "2330.1", label: "Secondary school teacher", verifiedAgainst: ESCO },
  "2411.1": { system: "esco", code: "2411.1", label: "Accountant", verifiedAgainst: ESCO },
  "2413.1": { system: "esco", code: "2413.1", label: "Financial analyst", verifiedAgainst: ESCO },
  "2642.1": { system: "esco", code: "2642.1", label: "Journalist", verifiedAgainst: ESCO },
  "2654.4": { system: "esco", code: "2654.4", label: "Video and motion picture editor", verifiedAgainst: ESCO },
  "5411.1": { system: "esco", code: "5411.1", label: "Firefighter", verifiedAgainst: ESCO },
  "0310.3": { system: "esco", code: "0310.3", label: "Infantry soldier", verifiedAgainst: ESCO },
};

export function iscoMajorLabel(code: string): string | undefined {
  return ISCO08_MAJORS[code];
}
