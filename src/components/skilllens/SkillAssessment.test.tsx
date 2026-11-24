import { fireEvent, render, screen } from "@testing-library/react";

afterEach(() => vi.unstubAllGlobals());

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SkillAssessment } from "./SkillAssessment";
import type { SkillLensInput } from "./SkillLensForm";

const input = (targetRole: string): SkillLensInput => ({
  currentRole: "Student",
  targetRole,
  skills: ["communication"],
});

const unsupported = /does not have a \w* ?path/;

describe("SkillAssessment unsupported-career warning", () => {
  it("clears the warning after selecting a valid listed role", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    expect(screen.getByText(unsupported)).toBeInTheDocument();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "frontend developer" } });
    fireEvent.click(screen.getByRole("button", { name: /Frontend Developer/ }));

    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
    expect(screen.getByText(/Assessing Frontend/)).toBeInTheDocument();
  });

  it("shows no warning for a valid role, then keeps it absent after switching roles", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "army officer" } });
    fireEvent.click(screen.getByRole("button", { name: /Army Officer/ }));

    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
    expect(screen.getByText(/Assessing Army Officer/)).toBeInTheDocument();
  });

  it("resets dependent selections when the industry changes", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    const combos = screen.getAllByRole("combobox");
    const industry = combos[0];
    const roleSelect = combos[combos.length - 1];
    expect(roleSelect).not.toHaveValue("");

    fireEvent.change(industry, { target: { value: "defence-security" } });
    // Cascade auto-selects the first valid role of the new industry — a valid
    // listed role, so no unsupported warning may appear.
    const last = screen.getAllByRole("combobox").at(-1)!;
    expect(last).not.toHaveValue("");
    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
  });

  it("shows custom-career guidance instead of the unsupported warning", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .Flarble Snizzle Gorp. as a custom career/ }));

    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
    expect(screen.getByText(/custom career path/)).toBeInTheDocument();
  });

  it("clears custom state when a supported role is then selected", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .Flarble Snizzle Gorp. as a custom career/ }));
    expect(screen.getByText(/custom career path/)).toBeInTheDocument();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "journalist" } });
    const journalistBtn = screen
      .getAllByRole("button", { name: /Journalist/ })
      .find((b) => b.textContent?.startsWith("Journalist"))!;
    fireEvent.click(journalistBtn);

    expect(screen.queryByText(/custom career path/)).not.toBeInTheDocument();
    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
    expect(screen.getByText(/Assessing Journalist/)).toBeInTheDocument();
  });

  it("stays consistent after rapid selection changes", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    const industry = screen.getAllByRole("combobox")[0];

    fireEvent.change(industry, { target: { value: "it-software" } });
    fireEvent.change(industry, { target: { value: "defence-security" } });
    fireEvent.change(industry, { target: { value: "it-software" } });

    // Each industry change cascade-selects a valid role, clearing the warning.
    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
    expect(screen.getAllByRole("combobox").at(-1)).not.toHaveValue("");

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "nurse" } });
    fireEvent.click(screen.getAllByRole("button", { name: /Nurse/ })[0]);
    expect(screen.queryByText(unsupported)).not.toBeInTheDocument();
  });
});

describe("unlisted typed roles", () => {
  it("confirms an unlisted target role via the Assess action", () => {
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));
    expect(screen.getByText(/custom career path/)).toBeInTheDocument();
    expect(screen.getByText("Assessment mode")).toBeInTheDocument();
  });

  it("does not submit an unconfirmed typed role", () => {
    render(<SkillAssessment input={input("IT Manager")} />);
    // No assessment sections until the user explicitly confirms the custom career.
    expect(screen.queryByText("Assessment mode")).not.toBeInTheDocument();
    expect(screen.queryByText("Step 1 · Rate your skills")).not.toBeInTheDocument();
  });

  it("offers custom assessment from the role search field", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "it manager" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .it manager. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    expect(screen.getByText(/custom career path/)).toBeInTheDocument();
  });
});

describe("custom-career UI consistency", () => {
  it("shows the confirmed title cleanly with a custom indicator", () => {
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));
    expect(screen.getAllByText("Custom career").length).toBeGreaterThan(0);
    expect(screen.getByText("IT Manager")).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("&ldquo;");
    expect(document.body.textContent).not.toContain("&rdquo;");
  });

  it("enforces self-reported mode and disables guided for custom careers", () => {
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));
    const guided = screen.getByRole("radio", { name: /Take a Guided Assessment/ });
    const selfReported = screen.getByRole("radio", { name: /Use My Entered Skills Only/ });
    expect(guided).toBeDisabled();
    expect(selfReported).toBeChecked();
  });

  it("restores guided mode when switching back to a supported role", () => {
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));
    expect(screen.getByRole("radio", { name: /Take a Guided Assessment/ })).toBeDisabled();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "nurse" } });
    fireEvent.click(screen.getAllByRole("button", { name: /Nurse/ })[0]);
    expect(screen.getByRole("radio", { name: /Take a Guided Assessment/ })).not.toBeDisabled();
  });

  it("re-enforces self-reported when switching from supported to custom", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    expect(screen.getByRole("radio", { name: /Take a Guided Assessment/ })).not.toBeDisabled();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "it manager" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .it manager. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));

    expect(screen.getAllByText("Custom career").length).toBeGreaterThan(0);
    expect(screen.getByRole("radio", { name: /Take a Guided Assessment/ })).toBeDisabled();
    expect(screen.getByRole("radio", { name: /Use My Entered Skills Only/ })).toBeChecked();
  });
});

const customReport = {
  trackId: "custom",
  trackTitle: "IT Manager",
  industryTitle: "",
  specializationTitle: "",
  readiness: 67,
  band: "developing",
  bandLabel: "Developing",
  explanation: "Limited self-assessment.",
  quiz: { correct: 0, total: 0, review: [] },
  skills: [{ id: "custom-0", name: "data", weight: 2, rating: 2, level: 0.67, quiz: null }],
  strengths: [],
  gaps: [],
  projects: [],
  resources: [],
  roadmap: [],
  narrative: { summary: "ok", nextStep: "research", source: "rules" },
  assessmentMode: "self-reported",
};

describe("custom-career submission", () => {
  it("shows Analyse My Skills and submits the custom assessment", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ report: customReport, aiConfigured: false }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));

    const btn = screen.getByRole("button", { name: /Analyse My Skills/ });
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);

    await screen.findByText("Custom career assessment");
    expect(fetchMock).toHaveBeenCalledWith("/api/skilllens/analyze", expect.objectContaining({ method: "POST" }));
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(body.isCustom).toBe(true);
    expect(body.trackId).toBe("IT Manager");
    expect(body.mode).toBe("self-reported");
    expect(body.answers).toEqual({});
    expect(body.skills).toContain("communication");
  });

  it("shows an error state when the custom analysis fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ error: "boom" }), { status: 500 })));
    render(<SkillAssessment input={input("IT Manager")} />);
    fireEvent.click(screen.getByRole("button", { name: /Assess .IT Manager. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: /Analyse My Skills/ }));
    await screen.findByText("boom");
  });
});

describe("custom-career action dedup", () => {
  it("shows only the Assess action for an unmatched query", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzqx unmatched role" } });
    expect(screen.getAllByRole("button", { name: /custom career/i })).toHaveLength(1);
    expect(screen.getByRole("button", { name: /Assess .zzqx unmatched role. as a custom career/ })).toBeInTheDocument();
  });

  it("keeps manual custom entry accessible with an empty search", () => {
    render(<SkillAssessment input={input("")} />);
    expect(screen.getByRole("button", { name: /custom career not listed/i })).toBeInTheDocument();
  });

  it("hides custom prompts when a supported role is selected", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "frontend developer" } });
    fireEvent.click(screen.getAllByRole("button", { name: /Frontend Developer/ })[0]);
    expect(screen.queryByRole("button", { name: /custom career not listed/i })).not.toBeInTheDocument();
  });

  it("custom Assess action still starts the custom assessment", () => {
    render(<SkillAssessment input={input("Flarble Snizzle Gorp")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "it manager" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .it manager. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    expect(screen.getAllByText("Custom career").length).toBeGreaterThan(0);
    expect(screen.getByText("it manager")).toBeInTheDocument();
  });
});

describe("duplicate custom-career action (form-entry path)", () => {
  it("shows only one custom action for an unmatched typed target role", () => {
    render(<SkillAssessment input={input("Badminton Player")} />);
    const actions = screen.getAllByRole("button", { name: /custom career/i });
    expect(actions).toHaveLength(1);
    expect(actions[0]).toHaveAccessibleName(/Assess .Badminton Player. as a custom career/);
    expect(screen.queryByRole("button", { name: /custom career not listed/i })).not.toBeInTheDocument();
  });

  it("keeps manual entry when both target role and search are empty", () => {
    render(<SkillAssessment input={input("")} />);
    expect(screen.getByRole("button", { name: /custom career not listed/i })).toBeInTheDocument();
  });
});

describe("custom-career prefill flow", () => {
  it("opens the custom input prefilled with the searched title", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Badminton Player" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .Badminton Player. as a custom career/ }));
    expect(screen.getByLabelText("Custom career")).toHaveValue("Badminton Player");
  });

  it("Use submits the exact searched title", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Badminton Player" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .Badminton Player. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    expect(screen.getByText("Badminton Player")).toBeInTheDocument();
    expect(screen.getAllByText("Custom career").length).toBeGreaterThan(0);
  });

  it("Cancel closes the input without selecting a career", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Badminton Player" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .Badminton Player. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    console.log("AFTER CANCEL:", screen.queryAllByRole("button").map((b) => b.textContent).join(" | "));
    expect(screen.queryByLabelText("Custom career")).not.toBeInTheDocument();
    expect(screen.queryByText("Custom career")).not.toBeInTheDocument();
  });

  it("pre-fills the new query, not a stale one", () => {
    render(<SkillAssessment input={input("Frontend Developer")} />);
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "Badminton Player" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .Badminton Player. as a custom career/ }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    fireEvent.change(search, { target: { value: "Underwater Archaeologist" } });
    fireEvent.click(screen.getByRole("button", { name: /Assess .Underwater Archaeologist. as a custom career/ }));
    expect(screen.getByLabelText("Custom career")).toHaveValue("Underwater Archaeologist");
  });
});
