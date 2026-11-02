import { cn } from "@/lib/cn";

/** Blurred purple orbs used behind hero sections. Purely decorative. */
export function GlowOrbs({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute top-[12%] left-[8%] size-[320px] rounded-full bg-brand/40 blur-[110px] sm:size-[420px]" />
      <div className="absolute right-[6%] bottom-[0%] size-[260px] rounded-full bg-accent/20 blur-[120px] sm:size-[360px]" />
    </div>
  );
}
