import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  subtitle: string;
  measure: string;
  source: string;
  /** Optional data-derived observation rendered between chart and caption. */
  note?: string;
  /** Extra classes on the figure (e.g. grid column span). */
  className?: string;
  children: ReactNode;
};

/** Medium, roughly square card that holds one chart plus its explanation and source. */
export function ChartCard({ id, title, subtitle, measure, source, note, className, children }: Props) {
  return (
    <figure
      aria-labelledby={`${id}-title`}
      className={`flex min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface p-4 sm:p-5 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-1">
        <h3 id={`${id}-title`} className="text-base font-medium text-fg">
          {title}
        </h3>
        <p className="text-xs text-muted">{subtitle}</p>
      </div>
      <div className="h-[300px] w-full min-w-0 sm:h-[340px]">{children}</div>
      {note ? <p className="text-xs leading-relaxed text-fg-soft">{note}</p> : null}
      <figcaption className="flex flex-col gap-1 border-t border-border pt-3 text-xs leading-relaxed text-muted">
        <span>
          <strong className="font-medium text-fg-soft">Measure:</strong> {measure}
        </span>
        <span>
          <strong className="font-medium text-fg-soft">Source:</strong> {source}
        </span>
      </figcaption>
    </figure>
  );
}

export function ChartSkeleton() {
  return (
    <div
      role="status"
      className="flex size-full animate-pulse items-center justify-center rounded-card bg-surface-deep"
    >
      <span className="text-xs text-muted">Loading chart…</span>
    </div>
  );
}
