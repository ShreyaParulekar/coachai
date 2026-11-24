import { Container } from "@/components/ui/Container";

export function DetailSkeleton({ label }: { label: string }) {
  return (
    <Container className="flex flex-col gap-5 py-16" aria-busy="true">
      <p role="status" className="sr-only">
        Loading {label}…
      </p>
      <div className="h-4 w-24 animate-pulse rounded bg-surface" />
      <div className="h-12 w-2/3 animate-pulse rounded bg-surface" />
      <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-surface" />
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-48 animate-pulse rounded-panel border border-border bg-surface" />
        ))}
      </div>
    </Container>
  );
}
