"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { heroVideo } from "@/lib/site";

type Status = "loading" | "playing" | "paused" | "error";

/**
 * Robot mascot video for the Home hero. Autoplays muted and looped; if the browser blocks
 * autoplay, the user prefers reduced motion, or the video fails, the poster and a play
 * control remain so the hero never looks empty.
 */
export function HeroVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.removeAttribute("autoplay");
      queueMicrotask(() => setStatus("paused"));
      return;
    }
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => setStatus((s) => (s === "error" ? s : "paused")));
    }
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play()?.catch(() => setStatus("paused"));
    } else {
      video.pause();
    }
  };

  const showPlayOverlay = status === "paused";

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-panel border border-border-soft bg-surface shadow-[0_0_80px_-20px_rgb(129_74_200/0.55)]",
        className,
      )}
      style={{ aspectRatio: `${heroVideo.width} / ${heroVideo.height}` }}
    >
      <video
        ref={ref}
        data-testid="hero-video"
        className="absolute inset-0 h-full w-full object-cover"
        src={heroVideo.src}
        poster={heroVideo.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus((s) => (s === "error" ? s : "paused"))}
        onError={() => setStatus("error")}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
      />

      <p className="absolute right-5 bottom-5 left-5 text-left text-lg leading-snug font-medium tracking-[-0.02em] text-fg sm:right-7 sm:bottom-6 sm:left-7 sm:text-2xl">
        Not sure where to start? <span className="text-gradient-brand whitespace-nowrap">We&apos;ve got you.</span>
      </p>

      {showPlayOverlay ? (
        <button
          type="button"
          onClick={toggle}
          aria-label="Play video"
          className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-soft bg-black/60 text-fg backdrop-blur transition-colors hover:bg-brand"
        >
          <Play aria-hidden="true" className="ml-0.5 size-6" />
        </button>
      ) : null}

      {status === "playing" ? (
        <button
          type="button"
          onClick={toggle}
          aria-label="Pause video"
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border border-border-soft bg-black/50 text-fg-strong backdrop-blur transition-colors hover:bg-black/80 hover:text-fg"
        >
          <Pause aria-hidden="true" className="size-4" />
        </button>
      ) : null}
    </div>
  );
}
