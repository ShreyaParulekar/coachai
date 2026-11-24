"use client";

import { Search } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { careerTaxonomy } from "@/data/careers";
import { getRoleContext } from "@/data/skilllens/taxonomy";
import { dataAvailability, getRoleOption, searchRoles, DUPLICATE_TITLES } from "@/data/market/search";
import { cn } from "@/lib/cn";

const selectClass =
  "h-11 w-full rounded-card border border-border bg-surface-deep px-3 text-sm text-fg focus-visible:outline-2 focus-visible:outline-accent";
const labelClass = "text-xs font-semibold tracking-[0.12em] text-accent uppercase";

const AVAILABILITY_LABEL: Record<string, string> = {
  role: "Role data",
  industry: "Industry data",
  proxy: "Related data",
  none: "No market data",
};

function AvailabilityBadge({ roleId }: { roleId: string }) {
  const a = dataAvailability(roleId);
  return (
    <span
      className={cn(
        "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        a === "role" && "border-brand/50 text-fg",
        a === "industry" && "border-border text-fg-soft",
        a === "proxy" && "border-border text-muted",
        a === "none" && "border-dashed border-border text-muted",
      )}
    >
      {AVAILABILITY_LABEL[a]}
    </span>
  );
}

/**
 * Taxonomy-driven career picker: global alias-aware search plus cascading
 * Industry → Specialization → Sub-specialization → Role selects.
 * `mode="search"` shows only the search box (used by Compare Careers).
 */
export function RolePicker({
  value,
  onPick,
  mode = "full",
  placeholder,
}: {
  value?: string;
  onPick: (roleId: string) => void;
  mode?: "full" | "search";
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const searchId = useId();

  const selected = value ? getRoleContext(value) : undefined;
  const industryId = selected?.industry.id ?? "";
  const specId = selected?.spec.id ?? "";
  const subId = selected?.sub?.id ?? "";

  const industry = careerTaxonomy.find((i) => i.id === industryId);
  const spec = industry?.specializations.find((s) => s.id === specId);
  const subs = spec?.subs ?? [];
  const sub = subs.find((s) => s.id === subId);

  const results = useMemo(() => searchRoles(query), [query]);

  function pick(roleId: string) {
    onPick(roleId);
    setQuery("");
  }

  const roleOptions = (() => {
    if (!spec) return [] as { id: string; title: string; group?: string }[];
    if (sub) return sub.roles.map((r) => ({ id: r.id, title: r.title }));
    const direct = spec.roles.map((r) => ({ id: r.id, title: r.title, group: spec.title }));
    const viaSubs = subs.flatMap((s) => s.roles.map((r) => ({ id: r.id, title: r.title, group: s.title })));
    return [...direct, ...viaSubs];
  })();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={searchId} className={labelClass}>
          Search careers
        </label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder ?? "e.g. data scientist, nurse, chartered accountant"}
            className="h-12 w-full rounded-card border border-border bg-surface-deep pr-3 pl-9 text-base text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
          />
        </div>
        {results.length ? (
          <ul className="flex max-h-72 flex-col divide-y divide-border overflow-y-auto rounded-card border border-border bg-surface-deep" aria-label="Career search results">
            {results.map((o) => {
              const dup = DUPLICATE_TITLES.has(o.title.toLowerCase());
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    onClick={() => pick(o.id)}
                    className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-brand/10"
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium text-fg">{o.title}</span>
                      <span className="truncate text-xs text-muted">
                        {o.industryTitle} · {o.specTitle}
                        {o.subTitle ? ` · ${o.subTitle}` : ""}
                        {dup ? "" : ""}
                      </span>
                    </span>
                    <AvailabilityBadge roleId={o.id} />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : query.trim().length >= 2 ? (
          <p className="text-sm text-muted" role="status">
            No taxonomy career matches “{query.trim()}”. Careers outside the taxonomy are not covered by market data.
          </p>
        ) : null}
      </div>

      {mode === "full" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor={`${searchId}-industry`} className={labelClass}>Industry</label>
            <select
              id={`${searchId}-industry`}
              value={industryId}
              onChange={(e) => {
                const ind = careerTaxonomy.find((i) => i.id === e.target.value);
                const firstSpec = ind?.specializations[0];
                const firstRole = firstSpec?.roles[0] ?? firstSpec?.subs?.[0]?.roles[0];
                pick(firstRole?.id ?? "");
              }}
              className={selectClass}
            >
              <option value="">Choose an industry</option>
              {careerTaxonomy.map((i) => (
                <option key={i.id} value={i.id}>{i.title}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${searchId}-spec`} className={labelClass}>Specialization</label>
            <select
              id={`${searchId}-spec`}
              value={specId}
              disabled={!industry}
              onChange={(e) => {
                const s = industry?.specializations.find((x) => x.id === e.target.value);
                const firstRole = s?.roles[0] ?? s?.subs?.[0]?.roles[0];
                pick(firstRole?.id ?? "");
              }}
              className={selectClass}
            >
              <option value="">Choose a specialization</option>
              {(industry?.specializations ?? []).map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>
          {subs.length ? (
            <div className="flex flex-col gap-2">
              <label htmlFor={`${searchId}-sub`} className={labelClass}>Sub-specialization</label>
              <select
                id={`${searchId}-sub`}
                value={subId}
                disabled={!spec}
                onChange={(e) => {
                  const s = subs.find((x) => x.id === e.target.value);
                  const firstRole = e.target.value ? s?.roles[0] : spec?.roles[0] ?? spec?.subs?.[0]?.roles[0];
                  pick(firstRole?.id ?? "");
                }}
                className={selectClass}
              >
                <option value="">All roles</option>
                {subs.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <label htmlFor={`${searchId}-role`} className={labelClass}>Job role</label>
            <select
              id={`${searchId}-role`}
              value={value ?? ""}
              disabled={!spec}
              onChange={(e) => pick(e.target.value)}
              className={cn(selectClass, !value && "text-muted")}
            >
              <option value="">Choose a job role</option>
              {roleOptions.map((r) => (
                <option key={r.id} value={r.id}>
                  {"group" in r && r.group !== spec?.title ? `${r.title} — ${r.group}` : r.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {value && getRoleOption(value) && DUPLICATE_TITLES.has(getRoleOption(value)!.title.toLowerCase()) ? (
        <p className="text-xs text-muted">
          Multiple careers share this title — the industry and specialization above identify the exact role.
        </p>
      ) : null}
    </div>
  );
}
