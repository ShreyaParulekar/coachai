import { ExternalLink } from "lucide-react";
import type { Source } from "@/data/sources";
import { cn } from "@/lib/cn";

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function formatDate(iso: string): string {
  if (/^\d{4}-\d{2}$/.test(iso)) return iso;
  return dateFmt.format(new Date(`${iso}T00:00:00Z`));
}

export function SourceList({
  sources,
  className,
  compact = false,
}: {
  sources: Source[];
  className?: string;
  compact?: boolean;
}) {
  return (
    <ul className={cn("flex flex-col gap-2 text-xs leading-relaxed text-muted", className)} aria-label="Sources">
      {sources.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-fg-soft underline decoration-border-soft underline-offset-2 hover:text-fg"
          >
            {s.title}
            <ExternalLink aria-hidden="true" className="size-3" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <span>
            {" "}
            · {s.publisher}
            {s.published ? ` · published ${formatDate(s.published)}` : ""} · retrieved {formatDate(s.retrieved)}
          </span>
          {!compact && s.methodology ? <span className="block">{s.methodology}</span> : null}
          {!compact && s.license ? <span className="block">Licence: {s.license}</span> : null}
        </li>
      ))}
    </ul>
  );
}
