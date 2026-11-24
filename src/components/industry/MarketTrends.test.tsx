import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { MarketTrends } from "./MarketTrends";
import { METRIC_RECORDS } from "@/data/market/metrics";
import { trendRecords } from "@/data/market/trends";

const payload = {
  origin: "supabase" as const,
  fetchedAt: "2026-11-23T00:00:00Z",
  oldestRetrieved: "2026-11-23",
  records: trendRecords(METRIC_RECORDS),
  sources: [],
};

describe("MarketTrends independence & geography", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(payload) }),
    );
  });

  it("takes no career prop and renders the labour-market module", () => {
    render(<MarketTrends />);
    expect(screen.getByText("Labour market intelligence")).toBeInTheDocument();
    expect(screen.getByText(/does not change with the career selected/i)).toBeInTheDocument();
  });

  it("shows India datasets by default", () => {
    render(<MarketTrends />);
    expect(screen.getByText("Industry & sector overview")).toBeInTheDocument();
    expect(screen.getByText("Salary trends across industries")).toBeInTheDocument();
    expect(screen.getByText("Growth & change across industries")).toBeInTheDocument();
    expect(screen.getByText("Skills in demand across industries")).toBeInTheDocument();
    expect(screen.getByText("Hiring & employment outlook")).toBeInTheDocument();
    expect(screen.getByText("Sources & methodology")).toBeInTheDocument();
  });

  it("India view shows real sector employment and honest unavailable states", async () => {
    render(<MarketTrends />);
    expect(await screen.findByText(/Employment by industry section, India/)).toBeInTheDocument();
    expect(screen.getByText("Salary by industry (all sectors)")).toBeInTheDocument();
    expect(screen.getByText("Projected employment growth")).toBeInTheDocument();
    expect(screen.getByText("Growing & declining industries, India")).toBeInTheDocument();
    expect(screen.getByText(/Largest industries by employment, India/)).toBeInTheDocument();
    expect(screen.getByText("Employer-requested skills across industries")).toBeInTheDocument();
    expect(screen.getByText("Hiring activity by industry")).toBeInTheDocument();
    // observed-change chart replaces the old "no history" unavailable card
    expect(screen.getByText(/Observed change in occupational-group employment, India/)).toBeInTheDocument();
  });

  it("Global view shows real country comparisons, not fabricated global aggregates", async () => {
    const user = userEvent.setup();
    render(<MarketTrends />);
    await user.click(screen.getByRole("button", { name: "Global" }));
    expect(await screen.findByText("Unemployment rate by country")).toBeInTheDocument();
    expect(screen.getByText("Labour-force participation by country")).toBeInTheDocument();
    expect(screen.getByText("Services share of employment by country")).toBeInTheDocument();
    expect(screen.getByText(/Employment by broad sector/)).toBeInTheDocument();
    expect(screen.getByText("Global salary comparisons")).toBeInTheDocument();
  });

  it("labels the data origin badge", async () => {
    render(<MarketTrends />);
    expect(await screen.findByText(/Live data · Supabase/)).toBeInTheDocument();
  });

  it("falls back to a labelled bundled state when the API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    render(<MarketTrends />);
    // API failure falls back to the bundled snapshot, clearly labelled — charts still render
    expect(await screen.findByText(/Bundled snapshot/)).toBeInTheDocument();
    expect(await screen.findByText(/Employment by industry section, India/)).toBeInTheDocument();
  });

  it("geography toggle updates aria-pressed state", async () => {
    const user = userEvent.setup();
    render(<MarketTrends />);
    const india = screen.getByRole("button", { name: "India" });
    const global = screen.getByRole("button", { name: "Global" });
    expect(india).toHaveAttribute("aria-pressed", "true");
    await user.click(global);
    expect(global).toHaveAttribute("aria-pressed", "true");
    expect(india).toHaveAttribute("aria-pressed", "false");
    await waitFor(() => expect(screen.getByText("Unemployment rate by country")).toBeInTheDocument());
  });
});
