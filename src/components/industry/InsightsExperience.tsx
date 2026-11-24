"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { ROLE_OPTIONS } from "@/data/market/search";
import { cn } from "@/lib/cn";
import { CareerIntelligence } from "./CareerIntelligence";
import { CompareCareers } from "./CompareCareers";
import { RolePicker } from "./RolePicker";

const MAX_COMPARE = 3;

type Mode = "explore" | "compare";

/**
 * Career Explorer with two modes: "Explore a Career" (single-role profile)
 * and "Compare Careers" (2–3 roles). Selection state — the explored role and
 * the comparison list — is shared across modes and mirrored to ?role=.
 */
export function InsightsExperience() {
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>("explore");
  // No career is pre-selected: ?role=<id> restores a deep link, otherwise empty.
  const [roleId, setRoleId] = useState(() => {
    const fromUrl = params.get("role");
    return fromUrl && ROLE_OPTIONS.some((o) => o.id === fromUrl) ? fromUrl : "";
  });
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const pick = useCallback((id: string) => {
    setRoleId(id);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("role", id);
    else url.searchParams.delete("role");
    window.history.replaceState(null, "", url.toString());
  }, []);

  function switchMode(next: Mode) {
    // Carry the explored career into slot 1 whenever Compare is empty —
    // comparison still starts empty if no career was ever selected.
    if (next === "compare" && compareIds.length === 0 && roleId) setCompareIds([roleId]);
    setMode(next);
  }

  const tabs: { id: Mode; label: string }[] = [
    { id: "explore", label: "Explore a Career" },
    { id: "compare", label: "Compare Careers" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Career Explorer mode" className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={mode === t.id}
            onClick={() => switchMode(t.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              mode === t.id ? "border-brand bg-brand text-fg" : "border-border text-fg-soft hover:text-fg",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mode === "explore" ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">Explore a Career</h2>
              <p className="text-sm text-fg-soft">
                Search all {ROLE_OPTIONS.length} careers by name or alias — no industry selection needed — or browse
                industry → specialization → role. The badge shows how much market data exists.
              </p>
            </div>
            <RolePicker value={roleId} onPick={pick} mode="full" />
          </div>
          <div className="min-w-0">
            {roleId ? (
              <CareerIntelligence key={roleId} roleId={roleId} />
            ) : (
              <div className="flex min-h-[320px] items-center justify-center rounded-panel border border-dashed border-border p-8 text-center">
                <p className="max-w-sm text-sm text-muted">
                  Select a career on the left — or search by name or alias — to see its profile and whatever market
                  data genuinely exists for it.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : null}
      {mode === "compare" ? (
        <CompareCareers
          ids={compareIds}
          onIdsChange={(next) => {
            if (next.length <= MAX_COMPARE) setCompareIds(next);
          }}
          onPickExplore={(id) => {
            pick(id);
            setMode("explore");
          }}
        />
      ) : null}
    </div>
  );
}
