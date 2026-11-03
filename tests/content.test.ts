import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const roots = ["src/app", "src/components", "src/content", "src/lib"];

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(tsx?|mdx?)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [full] : [];
  });
}

// Leftover Xtract template copy and out-of-scope promises from the Framer export.
const banned = [
  /xtract/i,
  /scale faster/i,
  /business growth/i,
  /AI automation/i,
  /AutomationTrigger/,
  /book a call/i,
  /resume/i,
  /interview/i,
  /\bATS\b/,
  /sign ?in/i,
  /sign ?up/i,
  /dashboard/i,
  /framer\.link|xlauncherx7|cal\.com/i,
];

describe("site copy", () => {
  const files = roots.flatMap((r) => sourceFiles(path.join(process.cwd(), r)));

  it.each(banned.map((re) => [re.source, re] as const))("contains no %s", (_, re) => {
    const hits = files.filter((f) => re.test(fs.readFileSync(f, "utf8"))).map((f) => path.relative(process.cwd(), f));
    expect(hits).toEqual([]);
  });

  it("contains no invented rupee salary figures", () => {
    const hits = files.filter((f) => /₹\s?\d/.test(fs.readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
