import type { CSSProperties } from "react";

type MarqueeProps = {
  items: string[];
  separator?: string;
  speed?: "fast" | "normal" | "slow";
};

const speedMap = {
  fast: "22s",
  normal: "35s",
  slow: "55s",
} as const;

export function Marquee({
  items,
  separator = "✦",
  speed = "normal",
}: MarqueeProps) {
  const doubled = [...items, ...items];
  const style = { "--marquee-duration": speedMap[speed] } as CSSProperties;

  return (
    <div className="relative overflow-hidden py-5">
      <div className="from-background absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r to-transparent" />
      <div className="from-background absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l to-transparent" />
      <div className="animate-marquee flex whitespace-nowrap" style={style}>
        {doubled.map((item, index) => (
          <span
            className="text-muted-foreground mx-6 inline-flex items-center gap-6 font-mono text-xs tracking-[0.22em] uppercase"
            key={`${item}-${index}`}
          >
            <span>{item}</span>
            <span className="text-primary/40">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
