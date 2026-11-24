"use client";

import { Search } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { careerTaxonomy, roleContexts } from "@/data/careers";
import { cn } from "@/lib/cn";

const selectClass =
  "h-12 w-full rounded-card border border-border-soft bg-surface-deep px-3 text-base text-fg focus-visible:outline-2 focus-visible:outline-accent";
const labelClass = "text-xs font-semibold tracking-[0.12em] text-accent uppercase";

const normalise = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

/**
 * Searchable cascading picker: Industry → Specialization → Sub-specialization → Job role.
 * Controlled by the selected role id (which is also the career track id).
 */
export function CareerPicker({
  value,
  onChange,
  onAssessCustom,
  onQueryChange,
  disabled,
}: {
  value: string;
  onChange: (roleId: string) => void;
  /** Called when the user confirms an unlisted typed title as a custom career. */
  onAssessCustom?: (title: string) => void;
  /** Reports the raw search query so parents can adjust surrounding UI. */
  onQueryChange?: (query: string, hasResults: boolean) => void;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const searchId = useId();

  const selected = useMemo(() => roleContexts.find((c) => c.role.id === value), [value]);
  const industryId = selected?.industry.id ?? "";
  const specId = selected?.spec.id ?? "";
  const subId = selected?.sub?.id ?? "";

  const industry = careerTaxonomy.find((i) => i.id === industryId);
  const spec = industry?.specializations.find((s) => s.id === specId);
  const subs = spec?.subs ?? [];
  const sub = subs.find((s) => s.id === subId);

  const searchResults = useMemo(() => {
    const q = normalise(query);
    if (q.length < 2) return [];
    return roleContexts
      .filter((c) => {
        const haystack = [c.role.title, c.role.id, ...(c.role.aliases ?? []), c.spec.title, c.industry.title]
          .map(normalise)
          .join(" ");
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [query]);

  function pick(roleId: string) {
    onChange(roleId);
    setQuery("");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={searchId} className={labelClass}>
          Search roles
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); onQueryChange?.(e.target.value, searchResults.length > 0); }}
            placeholder="e.g. data scientist, nurse, chartered accountant"
            disabled={disabled}
            className="h-12 w-full rounded-card border border-border-soft bg-surface-deep pr-3 pl-9 text-base text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
          />
        </div>
        {searchResults.length ? (
          <ul className="flex flex-col divide-y divide-border rounded-card border border-border-soft bg-surface-deep">
            {searchResults.map((c) => (
              <li key={c.role.id}>
                <button
                  type="button"
                  onClick={() => pick(c.role.id)}
                  className="flex w-full flex-col gap-0.5 px-3 py-2.5 text-left hover:bg-brand/10"
                >
                  <span className="text-sm font-medium text-fg">{c.role.title}</span>
                  <span className="text-xs text-muted">
                    {c.industry.title} · {c.spec.title}
                    {c.sub ? ` · ${c.sub.title}` : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {onAssessCustom && query.trim().length >= 2 && searchResults.length === 0 ? (
          <button
            type="button"
            onClick={() => {
              onAssessCustom(query.trim());
              setQuery("");
            }}
            className="self-start rounded-card border border-accent/50 px-3 py-2 text-sm text-accent hover:bg-brand/10"
          >
            Assess &ldquo;{query.trim()}&rdquo; as a custom career
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${searchId}-industry`} className={labelClass}>
            Industry
          </label>
          <select
            id={`${searchId}-industry`}
            value={industryId}
            disabled={disabled}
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
              <option key={i.id} value={i.id}>
                {i.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${searchId}-spec`} className={labelClass}>
            Specialization
          </label>
          <select
            id={`${searchId}-spec`}
            value={specId}
            disabled={disabled || !industry}
            onChange={(e) => {
              const s = industry?.specializations.find((x) => x.id === e.target.value);
              const firstRole = s?.roles[0] ?? s?.subs?.[0]?.roles[0];
              pick(firstRole?.id ?? "");
            }}
            className={selectClass}
          >
            <option value="">Choose a specialization</option>
            {(industry?.specializations ?? []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {subs.length ? (
          <div className="flex flex-col gap-2">
            <label htmlFor={`${searchId}-sub`} className={labelClass}>
              Sub-specialization
            </label>
            <select
              id={`${searchId}-sub`}
              value={subId}
              disabled={disabled || !spec}
              onChange={(e) => {
                const subSpec = subs.find((x) => x.id === e.target.value);
                const firstRole = e.target.value ? subSpec?.roles[0] : spec?.roles[0] ?? spec?.subs?.[0]?.roles[0];
                pick(firstRole?.id ?? "");
              }}
              className={selectClass}
            >
              <option value="">All roles</option>
              {subs.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <label htmlFor={`${searchId}-role`} className={labelClass}>
            Job role
          </label>
          <select
            id={`${searchId}-role`}
            value={value}
            disabled={disabled || !spec}
            onChange={(e) => pick(e.target.value)}
            className={cn(selectClass, !value && "text-muted")}
          >
            <option value="">Choose a job role</option>
            {sub
              ? sub.roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))
              : spec
                ? [
                    ...(spec.roles.length
                      ? [
                          <optgroup key="spec" label={spec.title}>
                            {spec.roles.map((r) => (
                              <option key={r.id} value={r.id}>
                                {r.title}
                              </option>
                            ))}
                          </optgroup>,
                        ]
                      : []),
                    ...subs.map((s) => (
                      <optgroup key={s.id} label={s.title}>
                        {s.roles.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.title}
                          </option>
                        ))}
                      </optgroup>
                    )),
                  ]
                : []}
          </select>
        </div>
      </div>
    </div>
  );
}
