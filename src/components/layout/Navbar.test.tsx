import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("renders all main links and marks the active route", () => {
    vi.mocked(usePathname).mockReturnValue("/skilllens");
    render(<Navbar />);
    const desktop = screen.getAllByRole("link", { name: "SkillLens" })[0];
    expect(desktop).toHaveAttribute("href", "/skilllens");
    expect(desktop).toHaveAttribute("aria-current", "page");
    expect(screen.getAllByRole("link", { name: "Industry Insights" })[0]).toHaveAttribute("href", "/industry-insights");
    expect(screen.getAllByRole("link", { name: "Entrance Roadmap" })[0]).toHaveAttribute("href", "/entrance-roadmap");
  });

  it("toggles the mobile menu", async () => {
    vi.mocked(usePathname).mockReturnValue("/");
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    const menu = document.getElementById("mobile-menu")!;
    expect(menu).not.toBeVisible();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(menu).toBeVisible();
    await userEvent.keyboard("{Escape}");
    expect(menu).not.toBeVisible();
  });
});
