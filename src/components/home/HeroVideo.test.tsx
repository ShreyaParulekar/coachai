import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { heroVideo } from "@/lib/site";
import { HeroVideo } from "./HeroVideo";

function mockMotion(reduce: boolean) {
  vi.mocked(window.matchMedia).mockImplementation(
    (query: string) => ({ matches: reduce && query.includes("reduce"), media: query }) as MediaQueryList,
  );
}

describe("HeroVideo", () => {
  let play: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    play = vi.fn(() => Promise.resolve());
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play as never);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    mockMotion(false);
  });
  afterEach(() => vi.restoreAllMocks());

  it("renders the supplied MP4 as a muted, looping, inline autoplay video", () => {
    render(<HeroVideo />);
    const video = screen.getByTestId("hero-video") as HTMLVideoElement;
    expect(video).toHaveAttribute("src", heroVideo.src);
    expect(video).toHaveAttribute("poster", heroVideo.poster);
    expect(video.autoplay).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute("playsinline");
    expect(video.className).toContain("object-cover");
  });

  it("shows the supporting message", () => {
    render(<HeroVideo />);
    expect(
      screen.getByText((_, el) => el?.tagName === "P" && el.textContent === "Not sure where to start? We've got you."),
    ).toBeInTheDocument();
  });

  it("offers a play button when autoplay is blocked", async () => {
    play.mockImplementationOnce(() => Promise.reject(new DOMException("blocked", "NotAllowedError")));
    render(<HeroVideo />);
    expect(await screen.findByRole("button", { name: "Play video" })).toBeInTheDocument();
  });

  it("toggles to a pause control once playing", async () => {
    render(<HeroVideo />);
    const video = screen.getByTestId("hero-video");
    act(() => {
      fireEvent.playing(video);
    });
    expect(screen.getByRole("button", { name: "Pause video" })).toBeInTheDocument();
  });

  it("does not autoplay for users who prefer reduced motion", async () => {
    mockMotion(true);
    render(<HeroVideo />);
    expect(await screen.findByRole("button", { name: "Play video" })).toBeInTheDocument();
    expect(play).not.toHaveBeenCalled();
  });

  it("keeps the poster and message if the video fails to load", () => {
    render(<HeroVideo />);
    const video = screen.getByTestId("hero-video");
    act(() => {
      fireEvent.error(video);
    });
    expect(screen.queryByRole("button", { name: /video/i })).not.toBeInTheDocument();
    expect(video).toHaveAttribute("poster", heroVideo.poster);
    expect(screen.getByText(/Not sure where to start\?/)).toBeInTheDocument();
  });
});
