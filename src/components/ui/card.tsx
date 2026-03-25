import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass-card rounded-card border-border/70 bg-surface/80 border p-6",
        className,
      )}
      {...props}
    />
  );
}
