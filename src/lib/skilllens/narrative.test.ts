import { describe, expect, it, vi } from "vitest";
import { getTrack } from "@/data/careers";
import { DEFAULT_MODELS, generateJson, getAiConfig } from "@/lib/ai/provider";
import { getServerEnv } from "@/lib/env";
import { narrate } from "./narrative";
import { analyzeSkills } from "./score";

const report = analyzeSkills(getTrack("frontend-developer")!, { "html-css": 2 }, {});
const okJson = (body: unknown) => vi.fn(async () => new Response(JSON.stringify(body), { status: 200 }));

describe("getAiConfig", () => {
  it("returns null without an API key for the selected provider", () => {
    expect(getAiConfig(getServerEnv({ AI_PROVIDER: "gemini", GROQ_API_KEY: "x" }))).toBeNull();
  });

  it("uses the provider default model unless AI_MODEL is set", () => {
    expect(getAiConfig(getServerEnv({ AI_PROVIDER: "groq", GROQ_API_KEY: "k" }))).toEqual({
      provider: "groq",
      apiKey: "k",
      model: DEFAULT_MODELS.groq,
    });
    expect(getAiConfig(getServerEnv({ AI_PROVIDER: "openai", OPENAI_API_KEY: "k", AI_MODEL: "m" }))?.model).toBe("m");
  });
});

describe("generateJson", () => {
  it("calls Gemini with the key in a header, not the URL", async () => {
    const fetchImpl = okJson({ candidates: [{ content: { parts: [{ text: '{"a":1}' }] } }] });
    const out = await generateJson(
      { provider: "gemini", model: "gemini-2.5-flash", apiKey: "secret" },
      { system: "s", prompt: "p", fetchImpl },
    );
    expect(out).toBe('{"a":1}');
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).not.toContain("secret");
    expect((init.headers as Record<string, string>)["x-goog-api-key"]).toBe("secret");
  });

  it("returns null on HTTP errors and network failures", async () => {
    const cfg = { provider: "openai" as const, model: "m", apiKey: "k" };
    expect(
      await generateJson(cfg, {
        system: "s",
        prompt: "p",
        fetchImpl: vi.fn(async () => new Response("", { status: 500 })),
      }),
    ).toBeNull();
    expect(
      await generateJson(cfg, {
        system: "s",
        prompt: "p",
        fetchImpl: vi.fn(async () => Promise.reject(new Error("down"))),
      }),
    ).toBeNull();
  });
});

describe("narrate", () => {
  const cfg = { provider: "groq" as const, model: "m", apiKey: "k" };

  it("returns null when AI is not configured", async () => {
    expect(await narrate(report, "Student", null)).toBeNull();
  });

  it("accepts a valid AI narrative", async () => {
    const content = JSON.stringify({
      summary: "You have a good start with HTML and CSS and should now focus on JavaScript fundamentals.",
      nextStep: "Complete the MDN JavaScript first steps module.",
    });
    const out = await narrate(report, "Student", cfg, okJson({ choices: [{ message: { content } }] }));
    expect(out?.source).toBe("ai");
  });

  it("rejects malformed AI output", async () => {
    expect(
      await narrate(report, "Student", cfg, okJson({ choices: [{ message: { content: "not json" } }] })),
    ).toBeNull();
    expect(
      await narrate(report, "Student", cfg, okJson({ choices: [{ message: { content: '{"summary":"x"}' } }] })),
    ).toBeNull();
  });
});
