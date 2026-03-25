import { cn } from "@/utils/cn";

const orbitRings = [
  {
    borderClassName: "border-border/30",
    directionClassName: "",
    dotClassName: "bg-white/28 shadow-[0_0_12px_hsla(0,0%,100%,0.14)]",
    dotPositionClassName: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
    durationClassName: "[animation-duration:52s]",
    sizeClassName: "h-[44rem] w-[44rem]",
  },
  {
    borderClassName: "border-primary/12",
    directionClassName: "[animation-direction:reverse]",
    dotClassName: "bg-primary shadow-[0_0_12px_hsl(165,80%,43%)]",
    dotPositionClassName: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
    durationClassName: "[animation-duration:35s]",
    sizeClassName: "h-[31rem] w-[31rem]",
  },
  {
    borderClassName: "border-accent/12",
    directionClassName: "",
    dotClassName: "bg-accent/70 shadow-[0_0_10px_hsla(270,75%,60%,0.45)]",
    dotPositionClassName:
      "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
    durationClassName: "[animation-duration:18s]",
    sizeClassName: "h-[19rem] w-[19rem]",
  },
] as const;

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="animate-pulse-glow bg-primary/10 absolute -top-40 right-0 h-[38rem] w-[38rem] rounded-full blur-[140px]" />
      <div className="animate-pulse-glow bg-accent/10 absolute -bottom-40 -left-20 h-[32rem] w-[32rem] rounded-full blur-[130px]" />
      <div className="animate-float bg-primary/8 absolute top-1/3 left-1/3 h-48 w-48 rounded-full blur-[90px]" />

      {orbitRings.map((ring) => (
        <div
          className={cn(
            "animate-spin-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",
            ring.sizeClassName,
            ring.directionClassName,
            ring.durationClassName,
          )}
          key={ring.sizeClassName}
        >
          <div
            className={cn(
              "absolute inset-0 rounded-full border",
              ring.borderClassName,
            )}
          />
          <div className={cn("absolute", ring.dotPositionClassName)}>
            <div className={cn("h-2 w-2 rounded-full", ring.dotClassName)} />
          </div>
        </div>
      ))}

      <div className="dot-grid absolute inset-0 opacity-30" />
    </div>
  );
}
