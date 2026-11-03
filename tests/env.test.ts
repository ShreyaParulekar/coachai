import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getPublicEnv, getServerEnv } from "@/lib/env";

function readEnvExample(): Record<string, string> {
  const text = fs.readFileSync(path.join(process.cwd(), ".env.example"), "utf8");
  const entries = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const i = line.indexOf("=");
      return [line.slice(0, i), line.slice(i + 1)] as const;
    });
  return Object.fromEntries(entries);
}

describe("environment validation", () => {
  it("accepts an unmodified copy of .env.example", () => {
    const example = readEnvExample();
    const server = getServerEnv(example);
    const pub = getPublicEnv(example);

    expect(server.AI_PROVIDER).toBe("gemini");
    expect(server.GEMINI_API_KEY).toBeUndefined();
    expect(server.SUPABASE_SERVICE_ROLE_KEY).toBeUndefined();
    expect(pub.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
    expect(pub.NEXT_PUBLIC_SUPABASE_URL).toBeUndefined();
  });

  it("treats blank values as unset and applies defaults", () => {
    expect(getServerEnv({ AI_PROVIDER: "", AI_MODEL: "  " })).toMatchObject({
      AI_PROVIDER: "gemini",
      AI_MODEL: undefined,
    });
  });

  it("still rejects invalid configured values", () => {
    expect(() => getPublicEnv({ NEXT_PUBLIC_SUPABASE_URL: "not-a-url" })).toThrow();
    expect(() => getPublicEnv({ NEXT_PUBLIC_SITE_URL: "localhost" })).toThrow();
    expect(() => getServerEnv({ AI_PROVIDER: "unknown" })).toThrow();
  });

  it("keeps configured credentials", () => {
    const env = getServerEnv({ AI_PROVIDER: "groq", GROQ_API_KEY: "test-key" });
    expect(env).toMatchObject({ AI_PROVIDER: "groq", GROQ_API_KEY: "test-key" });
  });
});
