import { roleContexts } from "@/data/careers";
import { resolveCareerMarket } from "./resolver";

export type RoleOption = {
  id: string;
  title: string;
  industryTitle: string;
  specTitle: string;
  subTitle?: string;
};

/**
 * Normalise for matching: lowercase, every run of non-alphanumeric characters
 * (spaces, slashes, hyphens, punctuation) becomes a single space. This makes
 * "ui/ux designer", "UI-UX Designer" and "ux ui designer" equivalent.
 */
const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Flattened taxonomy role list — the single source for all pickers. */
export const ROLE_OPTIONS: RoleOption[] = roleContexts.map((c) => ({
  id: c.role.id,
  title: c.role.title,
  industryTitle: c.industry.title,
  specTitle: c.spec.title,
  subTitle: c.sub?.title,
}));

const BY_ID = new Map(ROLE_OPTIONS.map((o) => [o.id, o]));

export function getRoleOption(roleId: string): RoleOption | undefined {
  return BY_ID.get(roleId);
}

/** Roles whose title appears more than once — need breadcrumb disambiguation. */
export const DUPLICATE_TITLES = new Set(
  ROLE_OPTIONS.map((o) => normalise(o.title)).filter((t, i, a) => a.indexOf(t) !== i),
);

/**
 * Global role search across title, id, aliases, specialization and industry —
 * independent of any industry selection. Returns up to `limit` matches.
 */
export function searchRoles(query: string, limit = 8): RoleOption[] {
  const q = normalise(query);
  if (q.length < 2) return [];
  const qTokens = q.split(" ").filter(Boolean);
  const results: { opt: RoleOption; score: number }[] = [];
  for (const c of roleContexts) {
    const hayTitle = normalise(c.role.title);
    const hay = [
      hayTitle,
      c.role.id,
      ...(c.role.aliases ?? []).map(normalise),
      normalise(c.spec.title),
      normalise(c.industry.title),
      c.sub ? normalise(c.sub.title) : "",
    ].join(" ");
    const hayTokens = new Set(hay.split(" "));
    // Match on the normalised phrase OR on all query tokens appearing in any
    // order — "ui/ux designer" must match "UX/UI Designer" (token order differs).
    const phraseHit = hay.includes(q);
    const tokenHit = qTokens.length > 0 && qTokens.every((t) => hayTokens.has(t));
    if (!phraseHit && !tokenHit) continue;
    const score = hayTitle === q ? 0 : phraseHit && hayTitle.includes(q) ? 1 : tokenHit && hayTitle.split(" ").every((t) => qTokens.includes(t)) ? 2 : 3;
    results.push({
      opt: {
        id: c.role.id,
        title: c.role.title,
        industryTitle: c.industry.title,
        specTitle: c.spec.title,
        subTitle: c.sub?.title,
      },
      score,
    });
  }
  results.sort((a, b) => a.score - b.score);
  return results.slice(0, limit).map((r) => r.opt);
}

/** Data-availability badge for a role, derived from the central resolver. */
export function dataAvailability(roleId: string) {
  return resolveCareerMarket(roleId).availability;
}
