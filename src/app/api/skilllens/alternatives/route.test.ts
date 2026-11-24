import { describe, expect, it } from "vitest";
import { POST } from "./route";

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/skilllens/alternatives", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

describe("POST /api/skilllens/alternatives", () => {
  it("rejects invalid JSON and invalid payloads", async () => {
    expect((await post("{")).status).toBe(400);
    expect((await post({})).status).toBe(400);
    expect((await post({ trackId: "" })).status).toBe(400);
  });

  it("returns 404 for unknown tracks", async () => {
    const res = await post({ trackId: "astronaut" });
    expect(res.status).toBe(404);
  });

  it("returns deterministic alternatives when AI is not configured", async () => {
    const res = await post({ trackId: "ux-designer", readiness: 55, bandLabel: "Developing" });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.aiConfigured).toBe(false);
    expect(data.source).toBe("rules");
    expect(data.alternatives.length).toBeGreaterThan(0);
    expect(data.alternatives.length).toBeLessThanOrEqual(5);
    for (const a of data.alternatives) {
      expect(a.id).not.toBe("ux-designer");
      expect(a.title).toBeTruthy();
      expect(a.reason.length).toBeGreaterThan(0);
    }
  });
});
