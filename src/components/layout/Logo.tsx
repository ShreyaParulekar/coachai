import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Coach AI home"
      className={cn("flex items-center gap-2.5 text-xl font-semibold tracking-tight", className)}
    >
      <Image src="/brand/coach-ai-star.png" alt="" width={40} height={40} priority className="size-9 sm:size-10" />
      <span>COACH AI</span>
    </Link>
  );
}
