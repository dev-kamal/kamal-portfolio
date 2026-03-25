import { Reveal } from "@/components/home/shared/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Card } from "@/components/ui/card";
import type { Stat } from "@/types/portfolio";

type AboutStatsProps = {
  items: Stat[];
};

export function AboutStats({ items }: AboutStatsProps) {
  return (
    <div className="relative z-20 grid grid-cols-2 gap-3">
      {items.map((item, index) => (
        <Reveal className="relative z-20" delay={0.2 + index * 0.08} key={item.label}>
          <Card className="relative z-20 rounded-[1.3rem] border-border/80 bg-surface-strong p-4 text-center">
            <p className="gradient-text text-display mb-1 text-3xl">
              <AnimatedCounter end={item.value} suffix={item.suffix} />
            </p>
            <p className="text-muted-foreground text-xs">{item.label}</p>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
