import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex min-h-[60vh] items-center py-16">
        <Card className="max-w-2xl space-y-5">
          <p className="text-muted text-sm font-semibold tracking-[0.22em] uppercase">
            404
          </p>
          <h1 className="text-foreground text-4xl font-semibold tracking-tight">
            The page you requested does not exist.
          </h1>
          <p className="text-muted leading-7">
            Use the home route to continue exploring the starter and its
            production defaults.
          </p>
          <Button asChild type="button">
            <Link href="/">Return home</Link>
          </Button>
        </Card>
      </div>
    </PageShell>
  );
}
