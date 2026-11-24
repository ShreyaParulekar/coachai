import { z } from "zod";
import { getTrack } from "@/data/careers";
import { getAiConfig } from "@/lib/ai/provider";
import { suggestAlternatives, type AssessmentFacts } from "@/lib/skilllens/alternatives";

const MAX_BODY_BYTES = 8_000;

const bodySchema = z.object({
  trackId: z.string().min(1).max(100),
  currentRole: z.string().trim().max(100).optional(),
  readiness: z.number().int().min(0).max(100).optional(),
  bandLabel: z.string().trim().max(60).optional(),
  strengths: z.array(z.string().max(120)).max(10).optional(),
  gaps: z.array(z.string().max(120)).max(10).optional(),
});

const error = (status: number, message: string) => Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return error(413, "Request is too large.");

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return error(400, "Request body must be valid JSON.");
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return error(400, "The request is missing or invalid fields.");

  const track = getTrack(parsed.data.trackId);
  if (!track) return error(404, "That career track is not available.");

  const facts: AssessmentFacts = {
    currentRole: parsed.data.currentRole,
    readiness: parsed.data.readiness,
    bandLabel: parsed.data.bandLabel,
    strengths: parsed.data.strengths,
    gaps: parsed.data.gaps,
  };

  let config = null;
  try {
    config = getAiConfig();
  } catch {
    config = null;
  }

  const result = await suggestAlternatives(track, facts, config);
  return Response.json(result);
}
