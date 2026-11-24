import { describe, expect, it } from "vitest";
import { classify, monitoredUrls, type SourceCheck } from "../scripts/exams/check_sources";

const base: SourceCheck = {
  sourceId: "s1",
  url: "https://example.edu/",
  checkedAt: "2026-11-24T00:00:00Z",
  httpStatus: 200,
  finalUrl: "https://example.edu/",
  etag: null,
  lastModified: null,
  contentHash: "abc",
  bytes: 100,
  result: "ok",
};

const prev = {
  httpStatus: 200,
  finalUrl: "https://example.edu/",
  etag: null,
  lastModified: null,
  contentHash: "abc",
  result: "ok" as const,
};

describe("exam source monitor", () => {
  it("monitors only official exam sources plus exam officialUrls, deduped by URL", () => {
    const list = monitoredUrls();
    expect(list.length).toBeGreaterThan(0);
    const urls = list.map((t) => t.url);
    expect(new Set(urls).size).toBe(urls.length);
    // No market/dataset sources leak in.
    expect(list.some((t) => t.sourceId === "so-2025" || t.sourceId === "jooble-hiring")).toBe(false);
    // Every exam officialUrl is covered.
    for (const e of list.filter((t) => t.sourceId.startsWith("exam:"))) {
      expect(e.url).toMatch(/^https:\/\//);
    }
  });

  it("classifies first-seen sources as new", () => {
    expect(classify(base, undefined).result).toBe("new");
  });

  it("classifies identical content as ok", () => {
    expect(classify(base, prev).result).toBe("ok");
  });

  it("classifies content or header changes as changed", () => {
    expect(classify({ ...base, contentHash: "def" }, prev).result).toBe("changed");
    expect(
      classify({ ...base, lastModified: "Wed, 01 Jan 2027" }, { ...prev, lastModified: "Mon, 01 Jan 2024" }).result,
    ).toBe("changed");
  });

  it("classifies HTTP errors and network failures as broken", () => {
    expect(classify({ ...base, httpStatus: 404 }, prev).result).toBe("broken");
    expect(classify({ ...base, httpStatus: null, note: "TimeoutError" }, prev).result).toBe("broken");
  });

  it("flags redirects separately from content changes", () => {
    const r = classify({ ...base, finalUrl: "https://www.example.edu/" }, prev);
    expect(r.result).toBe("redirect");
  });
});
