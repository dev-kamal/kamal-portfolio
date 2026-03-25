import { PageShell } from "@/components/layout/page-shell";

export default function Loading() {
  return (
    <PageShell>
      <div className="space-y-6 py-16 lg:py-24">
        <div className="bg-foreground/10 h-6 w-40 animate-pulse rounded-full" />
        <div className="bg-foreground/10 h-20 max-w-3xl animate-pulse rounded-[2rem]" />
        <div className="bg-foreground/10 h-8 max-w-2xl animate-pulse rounded-full" />
        <div className="grid gap-5 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-card border-border bg-surface/60 h-56 animate-pulse border shadow-[var(--shadow-panel)]"
            />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
