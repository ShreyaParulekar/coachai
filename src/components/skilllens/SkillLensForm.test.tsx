import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { SKILLLENS_STORAGE_KEY, SkillLensForm } from "./SkillLensForm";

const submit = () => fireEvent.click(screen.getByRole("button", { name: /Analyze Skills with AI/ }));

describe("SkillLensForm", () => {
  beforeEach(() => window.localStorage.clear());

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
