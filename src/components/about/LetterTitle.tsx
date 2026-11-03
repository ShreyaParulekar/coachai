import { cn } from "@/lib/cn";

/** Per-letter rolling title (Framer's animated module headings), played on card hover. */
export function LetterTitle({ text, className }: { text: string; className?: string }) {
  return (
    <h3 className={cn("relative", className)} aria-label={text}>
      <span aria-hidden="true" className="flex flex-wrap overflow-hidden">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="relative inline-block overflow-hidden whitespace-pre">
            <span
              className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transition-none"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch}
            </span>
            <span
              className="absolute inset-0 block translate-y-full text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:transition-none"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch}
            </span>
          </span>
        ))}
      </span>
    </h3>
  );
}
