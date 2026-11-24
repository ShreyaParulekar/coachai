"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useSavedList } from "@/lib/entrance/useSavedList";
import { cn } from "@/lib/cn";

export function SaveButton({
  storageKey,
  id,
  label,
  className,
}: {
  storageKey: string;
  id: string;
  label: string;
  className?: string;
}) {
  const { items, toggle } = useSavedList(storageKey);
  const saved = items.includes(id);
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggle(id)}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-card border px-3 text-sm font-medium transition-colors",
        saved ? "border-brand bg-brand/15 text-fg" : "border-border text-fg-soft hover:text-fg",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
      {saved ? "Saved" : "Save"}
      <span className="sr-only"> {label}</span>
    </button>
  );
}
