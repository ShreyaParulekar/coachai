import { getServerEnv } from "@/lib/env";

/** Server-only AI access. Never import from client components: it reads API keys from the environment. */

export type AiProvider = "gemini" | "groq" | "openrouter" | "openai";
export type AiConfig = { provider: AiProvider; model: string; apiKey: string };

export const DEFAULT_MODELS: Record<AiProvider, string> = {
  gemini: "gemini-3.5-flash-lite",
  groq: "llama-3.3-70b-versatile",
  openrouter: "openai/gpt-4o-mini",
  openai: "gpt-4o-mini",
};

const KEY_NAMES = {
  gemini: "GEMINI_API_KEY",
  groq: "GROQ_API_KEY",
  openrouter: "OPENROUTER_API_KEY",
  openai: "OPENAI_API_KEY",
} as const;

const OPENAI_COMPATIBLE_URLS: Record<Exclude<AiProvider, "gemini">, string> = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
  openai: "https://api.openai.com/v1/chat/completions",
};

export function getAiConfig(env: ReturnType<typeof getServerEnv> = getServerEnv()): AiConfig | null {
  const provider = env.AI_PROVIDER;
  const apiKey = env[KEY_NAMES[provider]];
  if (!apiKey) return null;
  return { provider, apiKey, model: env.AI_MODEL ?? DEFAULT_MODELS[provider] };
}

type GenerateOptions = { system: string; prompt: string; timeoutMs?: number; fetchImpl?: typeof fetch };

/** Asks the configured provider for a JSON response. Returns null on any failure so callers can fall back. */
export async function generateJson(
  config: AiConfig,
  { system, prompt, timeoutMs = 15000, fetchImpl = fetch }: GenerateOptions,
): Promise<string | null> {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    if (config.provider === "gemini") {
      const res = await fetchImpl(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:generateContent`,
        {
          method: "POST",
          signal,
          headers: { "content-type": "application/json", "x-goog-api-key": config.apiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.4, responseMimeType: "application/json" },
          }),
        },
      );
      if (!res.ok) {
        console.warn(`AI provider ${config.provider} model ${config.model} returned HTTP ${res.status}`);
        return null;
      }
      const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text == null) console.warn(`AI provider ${config.provider} model ${config.model} returned no content`);
      return text ?? null;
    }

    const res = await fetchImpl(OPENAI_COMPATIBLE_URLS[config.provider], {
      method: "POST",
      signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${config.apiKey}` },
      body: JSON.stringify({
        model: config.model,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt },
        ],
      }),
    });
    if (!res.ok) {
      console.warn(`AI provider ${config.provider} model ${config.model} returned HTTP ${res.status}`);
      return null;
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content;
    if (text == null) console.warn(`AI provider ${config.provider} model ${config.model} returned no content`);
    return text ?? null;
  } catch (e) {
    console.warn(
      `AI provider ${config.provider} model ${config.model} request failed: ${e instanceof Error ? e.name : "error"}`,
    );
    return null;
  }
}
