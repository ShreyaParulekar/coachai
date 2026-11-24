import type { Exam, KeyDate } from "@/data/exams";

export type DateStatus = "past" | "today" | "ongoing" | "upcoming";

function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function dateStatus(date: KeyDate, today: Date): DateStatus | null {
  if (!date.iso) return null;
  const t = dayKey(today);
  const end = date.endIso ?? date.iso;
  if (end < t) return "past";
  if (date.iso > t) return "upcoming";
  if (date.endIso && date.endIso !== date.iso) return "ongoing";
  return "today";
}

/** First scheduled date on or after today, if any. */
export function nextKeyDate(exam: Exam, today: Date): KeyDate | undefined {
  const t = dayKey(today);
  return exam.dates.filter((d) => d.iso && (d.endIso ?? d.iso) >= t).sort((a, b) => (a.iso! < b.iso! ? -1 : 1))[0];
}

export function daysUntil(iso: string, today: Date): number {
  const [y, m, d] = iso.split("-").map(Number);
  const target = Date.UTC(y, m - 1, d);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - now) / 86_400_000);
}

export type ExamFilters = {
  query: string;
  stream: string;
  level: string;
  savedOnly: boolean;
};

export function filterExams(list: Exam[], f: ExamFilters, saved: string[]): Exam[] {
  const q = f.query.trim().toLowerCase();
  return list.filter((e) => {
    if (f.stream !== "All" && !e.streams.includes(f.stream as Exam["streams"][number])) return false;
    if (f.level !== "All" && e.level !== f.level) return false;
    if (f.savedOnly && !saved.includes(e.slug)) return false;
    if (!q) return true;
    return [e.name, e.fullName, e.conductingBody, ...e.leadsTo].some((s) => s.toLowerCase().includes(q));
  });
}

export function filterExamsSimple(list: Exam[], query: string, stream: string, level: string): Exam[] {
  const q = query.trim().toLowerCase();
  return list.filter((e) => {
    if (stream !== "All" && !e.streams.includes(stream as Exam["streams"][number])) return false;
    if (level !== "All" && e.level !== level) return false;
    if (!q) return true;
    return [e.name, e.fullName, e.conductingBody, ...e.leadsTo].some((s) => s.toLowerCase().includes(q));
  });
}
