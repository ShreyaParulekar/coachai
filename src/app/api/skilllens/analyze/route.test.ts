import { describe, expect, it } from "vitest";
import { POST } from "./route";

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/skilllens/analyze", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

describe("POST /api/skilllens/analyze", () => {
  it("rejects invalid JSON and invalid payloads", async () => {
    expect((await post("{")).status).toBe(400);
    expect((await post({ trackId: "ux-designer" })).status).toBe(400);
    expect(
      (await post({ currentRole: "Student", trackId: "ux-designer", ratings: { figma: 7 }, answers: {} })).status,
    ).toBe(400);
  });

  it("returns 404 for unknown tracks", async () => {
    const res = await post({ currentRole: "Student", trackId: "astronaut", ratings: {}, answers: {} });
    expect(res.status).toBe(404);
  });

  it("returns a rules-based report when AI is not configured", async () => {
    const res = await post({
      currentRole: "B.Des student",
      trackId: "ux-designer",
      ratings: { research: 3, figma: 2 },
      answers: { "ux-contrast": 2 },
    });
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.aiConfigured).toBe(false);
    expect(data.report.trackId).toBe("ux-designer");
    expect(data.report.narrative.source).toBe("rules");
    expect(data.report.quiz).toMatchObject({ correct: 1, total: 1 });
  });
});
