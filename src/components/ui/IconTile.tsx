import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-icon border border-border bg-surface-deep text-fg",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={2} />
    </span>
  );
}
