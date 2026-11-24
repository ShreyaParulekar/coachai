import { z } from "zod";

type EnvSource = Record<string, string | undefined>;

/** Blank values (e.g. `KEY=` copied from `.env.example`) mean "not configured". */
const blankToUndefined = (value: unknown) => (typeof value === "string" && value.trim() === "" ? undefined : value);

const optional = <T extends z.ZodType>(schema: T) => z.preprocess(blankToUndefined, schema.optional());

/** Server-only environment. Import only from server code (route handlers, server actions). */
export const serverSchema = z.object({
  AI_PROVIDER: z.preprocess(blankToUndefined, z.enum(["gemini", "groq", "openrouter", "openai"]).default("gemini")),
  AI_MODEL: optional(z.string()),
  GEMINI_API_KEY: optional(z.string()),
  GROQ_API_KEY: optional(z.string()),
  OPENROUTER_API_KEY: optional(z.string()),
  OPENAI_API_KEY: optional(z.string()),
  SUPABASE_SERVICE_ROLE_KEY: optional(z.string()),
  MARKET_IMPORT_KEY: optional(z.string()),
});

export const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optional(z.url()),
  NEXT_PUBLIC_SUPABASE_URL: optional(z.url()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optional(z.string()),
});

export function getServerEnv(source: EnvSource = process.env) {
  return serverSchema.parse(source);
}

export function getPublicEnv(
  source: EnvSource = {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
) {
  return publicSchema.parse(source);
}
