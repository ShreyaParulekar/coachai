import { afterEach, describe, expect, it, vi } from "vitest";
import { absoluteUrl, normalizeSiteUrl } from "@/lib/site";

describe("site URL normalisation", () => {
  it.each([
    ["https://coachai.example", "https://coachai.example"],
    ["https://coachai.example/", "https://coachai.example"],
    ["https://coachai.example///", "https://coachai.example"],
    [" https://coachai.example/ ", "https://coachai.example"],
    ["", "http://localhost:3000"],
    [undefined, "http://localhost:3000"],
  ])("normalizeSiteUrl(%j) -> %s", (input, expected) => {
    expect(normalizeSiteUrl(input)).toBe(expected);
  });

  it("joins paths without doubling slashes", () => {
    expect(absoluteUrl("/", "https://coachai.example/")).toBe("https://coachai.example");
    expect(absoluteUrl("/skilllens", "https://coachai.example/")).toBe("https://coachai.example/skilllens");
    expect(absoluteUrl("about", "https://coachai.example")).toBe("https://coachai.example/about");
  });
});

describe("sitemap and robots", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function load(siteUrl: string) {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", siteUrl);
    vi.resetModules();
    const sitemap = (await import("@/app/sitemap")).default;
    const robots = (await import("@/app/robots")).default;
    return { urls: sitemap().map((entry) => entry.url), robots: robots() };
  }

  it.each(["https://coachai.example", "https://coachai.example/"])("produces clean URLs for %s", async (siteUrl) => {
    const { urls, robots } = await load(siteUrl);
    expect(urls).toEqual([
      "https://coachai.example",
      "https://coachai.example/entrance-roadmap",
      "https://coachai.example/skilllens",
      "https://coachai.example/industry-insights",
      "https://coachai.example/about",
    ]);
    expect(robots.sitemap).toBe("https://coachai.example/sitemap.xml");
  });
});
