import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { analyzeSkills } from "@/lib/skilllens/score";
import { getTrack } from "@/data/careers";
import { SKILLLENS_STORAGE_KEY, SkillLensForm } from "./SkillLensForm";

const submit = () => fireEvent.click(screen.getByRole("button", { name: /Analyze Skills with AI/ }));

describe("SkillLensForm", () => {
  beforeEach(() => window.localStorage.clear());
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("validates required fields and focuses the first invalid one", () => {
    render(<SkillLensForm />);
    submit();
    const current = screen.getByLabelText("Current role or field of study");
    expect(current).toHaveAttribute("aria-invalid", "true");
    expect(current).toHaveFocus();
    expect(screen.getByText("Enter your current role or field of study.")).toBeInTheDocument();
    expect(screen.getByText("List at least one skill, separated by commas.")).toBeInTheDocument();
    expect(window.localStorage.getItem(SKILLLENS_STORAGE_KEY)).toBeNull();
  });

  it("saves valid input locally and confirms without claiming results", () => {
    render(<SkillLensForm />);
    fireEvent.change(screen.getByLabelText("Current role or field of study"), { target: { value: "B.Sc. student" } });
    fireEvent.change(screen.getByLabelText("Target role"), { target: { value: "UX Designer" } });
    fireEvent.change(screen.getByLabelText("Current skills"), { target: { value: "Figma, Research, , Prototyping" } });
    submit();

    expect(screen.getByText("Your details are ready for analysis")).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Your skills" }).children).toHaveLength(3);
    expect(JSON.parse(window.localStorage.getItem(SKILLLENS_STORAGE_KEY)!)).toEqual({
      currentRole: "B.Sc. student",
      targetRole: "UX Designer",
      skills: ["Figma", "Research", "Prototyping"],
    });
  });

  it("pre-fills the matched career path and listed skills", () => {
    render(<SkillLensForm />);
    fireEvent.change(screen.getByLabelText("Current role or field of study"), { target: { value: "B.Sc. student" } });
    fireEvent.change(screen.getByLabelText("Target role"), { target: { value: "UX Designer" } });
    fireEvent.change(screen.getByLabelText("Current skills"), { target: { value: "Figma" } });
    submit();
    expect(screen.getByLabelText("Job role")).toHaveValue("ux-designer");
    expect(screen.getByLabelText("Industry")).toHaveValue("design-creative");
    expect(screen.getByLabelText("Specialization")).toHaveValue("ux-ui-design");
    const figma = screen.getByRole("radiogroup", { name: "Figma" });
    expect(within(figma).getByRole("radio", { name: "Working knowledge" })).toBeChecked();
  });

  it("requires every scenario question, then shows the report", async () => {
    const track = getTrack("ux-designer")!;
    const report = analyzeSkills(track, { figma: 2 }, Object.fromEntries(track.questions.map((q) => [q.id, q.answer])));
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ report, aiConfigured: false }), { status: 200 }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    render(<SkillLensForm />);
    fireEvent.change(screen.getByLabelText("Current role or field of study"), { target: { value: "B.Sc. student" } });
    fireEvent.change(screen.getByLabelText("Target role"), { target: { value: "UX Designer" } });
    fireEvent.change(screen.getByLabelText("Current skills"), { target: { value: "Figma" } });
    submit();

    fireEvent.click(screen.getByRole("button", { name: /Generate my report/ }));
    expect(screen.getAllByText("Choose an answer to continue.")).toHaveLength(4);
    expect(fetchMock).not.toHaveBeenCalled();

    for (const q of track.questions) {
      const group = screen.getByRole("group", {
        name: new RegExp(q.prompt.slice(0, 20).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
      });
      fireEvent.click(within(group).getByRole("radio", { name: q.options[q.answer] }));
    }
    fireEvent.click(screen.getByRole("button", { name: /Generate my report/ }));
    expect(await screen.findByRole("heading", { name: "UX/UI Designer" })).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Readiness" })).toHaveAttribute(
      "aria-valuenow",
      String(report.readiness),
    );
    expect(fetchMock).toHaveBeenCalledWith("/api/skilllens/analyze", expect.objectContaining({ method: "POST" }));
  });

  it("shows a retryable error when the analysis fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ error: "Server busy" }), { status: 500 })),
    );
    render(<SkillLensForm />);
    fireEvent.change(screen.getByLabelText("Current role or field of study"), { target: { value: "Student" } });
    fireEvent.change(screen.getByLabelText("Target role"), { target: { value: "Data analyst" } });
    fireEvent.change(screen.getByLabelText("Current skills"), { target: { value: "SQL" } });
    submit();
    for (const q of getTrack("data-analyst")!.questions) {
      fireEvent.click(screen.getAllByRole("radio", { name: q.options[0] })[0]);
    }
    fireEvent.click(screen.getByRole("button", { name: /Generate my report/ }));
    expect(await screen.findByText("Server busy")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Generate my report/ })).toBeEnabled();
  });

  it("restores the last entry from this device", () => {
    window.localStorage.setItem(
      SKILLLENS_STORAGE_KEY,
      JSON.stringify({ currentRole: "Student", targetRole: "Data Analyst", skills: ["SQL", "Excel"] }),
    );
    render(<SkillLensForm />);
    expect(screen.getByLabelText("Target role")).toHaveValue("Data Analyst");
    expect(screen.getByLabelText("Current skills")).toHaveValue("SQL, Excel");
  });
});
