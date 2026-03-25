import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "text-muted-foreground rounded-pill inline-flex items-center gap-3 text-xs font-medium tracking-[0.26em] uppercase",
        className,
      )}
      {...props}
    />
  );
}
