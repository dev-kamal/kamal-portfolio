"use client";

import { useEffect } from "react";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <div className="flex min-h-[60vh] items-center py-16">
        <Card className="max-w-2xl space-y-5">
          <p className="text-muted text-sm font-semibold tracking-[0.22em] uppercase">
            Unexpected error
          </p>
          <h1 className="text-foreground text-4xl font-semibold tracking-tight">
            Something broke before the page could finish rendering.
          </h1>
          <p className="text-muted leading-7">
            Use the reset action to retry the route. If the problem persists,
            inspect the server logs or the digest attached to this error.
          </p>
          {error.digest ? (
            <p className="rounded-card border-border bg-background/70 text-muted border px-4 py-3 text-sm">
              Error digest: {error.digest}
            </p>
          ) : null}
          <Button onClick={reset} type="button">
            Retry render
          </Button>
        </Card>
      </div>
    </PageShell>
  );
}
