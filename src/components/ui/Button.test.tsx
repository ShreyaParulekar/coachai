import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, ButtonLink } from "./Button";

describe("Button", () => {
  it("exposes a single accessible label despite the duplicated rolling text", () => {
    render(<Button>Analyze</Button>);
    expect(screen.getByRole("button", { name: "Analyze" })).toBeInTheDocument();
  });

  it("renders links with brand styling", () => {
    render(<ButtonLink href="/skilllens">Start</ButtonLink>);
    const link = screen.getByRole("link", { name: "Start" });
    expect(link).toHaveAttribute("href", "/skilllens");
    expect(link.className).toContain("bg-brand");
  });
});
