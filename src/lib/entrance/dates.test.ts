import { describe, expect, it } from "vitest";
import { exams, type Exam } from "@/data/exams";
import { dateStatus, daysUntil, filterExams, nextKeyDate } from "./dates";

const day = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
};

describe("dateStatus", () => {
  it("marks single dates as past, today or upcoming", () => {
    const date = { label: "Exam", value: "17 Jan 2027", iso: "2027-01-17" };
    expect(dateStatus(date, day("2027-01-16"))).toBe("upcoming");
    expect(dateStatus(date, day("2027-01-17"))).toBe("today");
    expect(dateStatus(date, day("2027-01-18"))).toBe("past");
  });

  it("treats windows as ongoing until their end date", () => {
    const window = { label: "Apply", value: "24 Oct – 22 Nov", iso: "2026-10-24", endIso: "2026-11-22" };
    expect(dateStatus(window, day("2026-11-05"))).toBe("ongoing");
    expect(dateStatus(window, day("2026-11-23"))).toBe("past");
  });

  it("returns null for unscheduled items", () => {
    expect(dateStatus({ label: "Result", value: "March 2027" }, day("2026-11-05"))).toBeNull();
  });
});

describe("nextKeyDate", () => {
  it("returns an open application window before later dates", () => {
    const jee = exams.find((e) => e.slug === "jee-main") as Exam;
    expect(nextKeyDate(jee, day("2026-11-05"))?.label).toBe("Session 1 applications");
  });

  it("returns undefined when every date has passed", () => {
    const neet = exams.find((e) => e.slug === "neet-ug") as Exam;
    expect(nextKeyDate(neet, day("2026-11-05"))).toBeUndefined();
  });
});

describe("daysUntil", () => {
  it("counts whole calendar days", () => {
    expect(daysUntil("2026-11-10", day("2026-11-05"))).toBe(5);
    expect(daysUntil("2026-11-05", day("2026-11-05"))).toBe(0);
  });
});

describe("filterExams", () => {
  const base = { query: "", stream: "All", level: "All", savedOnly: false };

  it("filters by stream and level", () => {
    const design = filterExams(exams, { ...base, stream: "Design" }, []);
    expect(design.map((e) => e.slug)).toEqual(expect.arrayContaining(["uceed", "ceed", "niftee"]));
    expect(filterExams(exams, { ...base, stream: "Design", level: "PG" }, []).map((e) => e.slug)).toEqual(["ceed"]);
  });

  it("searches names, bodies and courses case-insensitively", () => {
    expect(filterExams(exams, { ...base, query: "b.des" }, []).map((e) => e.slug)).toContain("uceed");
    expect(filterExams(exams, { ...base, query: "iit madras" }, []).map((e) => e.slug)).toEqual(["gate"]);
  });

  it("limits to saved exams", () => {
    expect(filterExams(exams, { ...base, savedOnly: true }, ["clat"]).map((e) => e.slug)).toEqual(["clat"]);
  });
});
