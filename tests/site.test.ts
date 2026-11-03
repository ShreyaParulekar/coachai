import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { footerCompany, footerTools, mainNav, primaryCta } from "@/lib/site";

const appDir = path.join(process.cwd(), "src/app");

function routeExists(href: string) {
  const file = href === "/" ? "page.tsx" : path.join(href.slice(1), "page.tsx");
  return fs.existsSync(path.join(appDir, file));
}

describe("site navigation", () => {
  it("every nav, footer and CTA link points to an existing route", () => {
    for (const item of [...mainNav, ...footerTools, ...footerCompany, primaryCta]) {
      expect(routeExists(item.href), `${item.label} -> ${item.href}`).toBe(true);
    }
  });

  it("does not link to out-of-scope features", () => {
    const labels = [...mainNav, ...footerTools, ...footerCompany, primaryCta].map((i) => i.label.toLowerCase());
    for (const banned of ["sign in", "sign up", "resume", "interview", "dashboard"]) {
      expect(labels.some((l) => l.includes(banned))).toBe(false);
    }
  });
});
