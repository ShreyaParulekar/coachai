import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & { glow?: "bottom" | "corner" | "diagonal" | "none" };

const glows = {
  bottom: "glow-bottom",
  corner: "glow-corner",
  diagonal: "glow-diagonal",
  none: "bg-surface",
} as const;

export function Card({ glow = "none", className, ...props }: CardProps) {
  return <div className={cn("rounded-card border border-border", glows[glow], className)} {...props} />;
}
