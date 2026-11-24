"use client";

import { useSyncExternalStore } from "react";
import type { Exam, KeyDate } from "@/data/exams";
import { cn } from "@/lib/cn";
import { dateStatus, daysUntil, nextKeyDate } from "@/lib/entrance/dates";

const noop = () => () => {};

/** Today's date on the client; null during server render so status badges never mismatch. */
export function useToday(): Date | null {
  return useSyncExternalStore(
    noop,
    () => todayCache.get(),
    () => null,
  );
}

const todayCache = {
  value: null as Date | null,
  key: "",
  get() {
    const now = new Date();
    const key = now.toDateString();
    if (key !== this.key) {
      this.key = key;
      this.value = now;
    }
    return this.value;
  },
};

const STATUS_STYLE = {
  past: "border-border text-muted",
  today: "border-brand bg-brand/20 text-fg",
  ongoing: "border-brand bg-brand/20 text-fg",
  upcoming: "border-border-soft text-fg-soft",
} as const;

const STATUS_LABEL = { past: "Passed", today: "Today", ongoing: "Open now", upcoming: "Upcoming" } as const;

export function KeyDateList({ dates }: { dates: KeyDate[] }) {
  const today = useToday();
  if (dates.length === 0) {
    return <p className="text-sm text-muted">No verified dates are published for this cycle yet.</p>;
  }
  return (
    <ol className="flex flex-col divide-y divide-border">
      {dates.map((d) => {
        const status = today ? dateStatus(d, today) : null;
        return (
          <li
            key={d.label}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <span className={cn("text-sm", status === "past" ? "text-muted" : "text-fg-strong")}>{d.label}</span>
            <span className="flex items-center gap-2 text-sm">
              <span className={cn("tabular-nums", status === "past" ? "text-muted" : "text-fg")}>{d.value}</span>
              {status ? (
                <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", STATUS_STYLE[status])}>
                  {STATUS_LABEL[status]}
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function NextDate({ exam }: { exam: Exam }) {
  const today = useToday();
  if (!today) return <span className="text-muted">Checking dates…</span>;
  const next = nextKeyDate(exam, today);
  if (!next) {
    return (
      <span className="text-muted">{exam.dates.length ? "All listed dates have passed" : "Dates not published"}</span>
    );
  }
  const status = dateStatus(next, today);
  if (status === "ongoing") {
    const left = daysUntil(next.endIso!, today);
    return (
      <span>
        <span className="text-fg">{next.label}</span>
        <span className="text-muted">
          {" "}
          · open now · closes {left === 0 ? "today" : `in ${left} day${left === 1 ? "" : "s"}`}
        </span>
      </span>
    );
  }
  const days = daysUntil(next.iso!, today);
  return (
    <span>
      <span className="text-fg">{next.label}</span>
      <span className="text-muted">
        {" "}
        · {next.value} · {days === 0 ? "today" : `in ${days} day${days === 1 ? "" : "s"}`}
      </span>
    </span>
  );
}
