import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { exams } from "@/data/exams";
import { SAVED_EXAMS_KEY } from "@/lib/entrance/useSavedList";
import { ExamExplorer } from "./ExamExplorer";

describe("ExamExplorer", () => {
  beforeEach(() => window.localStorage.clear());

  it("lists every exam and filters by search", async () => {
    const user = userEvent.setup();
    render(<ExamExplorer />);
    expect(screen.getByText(`Showing ${exams.length} of ${exams.length} exams`)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Search exams"), "law");
    expect(screen.getByRole("heading", { name: "CLAT" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "GATE" })).not.toBeInTheDocument();
  });

  it("shows an empty state with a reset action", async () => {
    const user = userEvent.setup();
    render(<ExamExplorer />);
    await user.type(screen.getByLabelText("Search exams"), "zzzz");
    expect(screen.getByText("No exams match these filters.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear all filters" }));
    expect(screen.getByText(`Showing ${exams.length} of ${exams.length} exams`)).toBeInTheDocument();
  });

  it("saves exams to localStorage and filters to saved", async () => {
    const user = userEvent.setup();
    render(<ExamExplorer />);
    const card = screen.getByRole("heading", { name: "UCEED" }).closest("li") as HTMLElement;
    await user.click(within(card).getByRole("button", { name: /Save/ }));
    expect(JSON.parse(window.localStorage.getItem(SAVED_EXAMS_KEY) ?? "[]")).toEqual(["uceed"]);
    await user.click(screen.getByRole("button", { name: "Saved (1)" }));
    expect(screen.getByText(`Showing 1 of ${exams.length} exams`)).toBeInTheDocument();
  });

  it("compares two exams side by side and caps selection at three", async () => {
    const user = userEvent.setup();
    render(<ExamExplorer />);
    const boxes = screen.getAllByRole("checkbox", { name: "Compare" });
    await user.click(boxes[0]);
    expect(screen.getByText(/Select one more exam/)).toBeInTheDocument();
    await user.click(boxes[1]);
    await user.click(boxes[2]);
    const table = screen.getByRole("table");
    expect(within(table).getAllByRole("columnheader")).toHaveLength(4);
    expect(boxes[3]).toBeDisabled();
  });
});
