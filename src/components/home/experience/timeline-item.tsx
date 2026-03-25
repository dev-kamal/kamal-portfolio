import { Reveal } from "@/components/home/shared/reveal";
import { AppIcon } from "@/components/home/shared/app-icon";
import { Card } from "@/components/ui/card";
import type { TimelineItem } from "@/types/portfolio";

type TimelineCardProps = {
  index: number;
  item: TimelineItem;
};

export function TimelineCard({ index, item }: TimelineCardProps) {
  const alignedRight = index % 2 === 1;

  return (
    <Reveal
      className={`relative mb-12 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${
        alignedRight ? "md:ml-auto md:pl-12" : "md:pr-12"
      }`}
      delay={index * 0.12}
    >
      <div
        className={`absolute top-2 left-0 flex h-10 w-10 items-center justify-center rounded-full ${
          item.current ? "bg-primary/20" : "bg-muted"
        } ${alignedRight ? "md:-left-5" : "md:-right-5 md:left-auto"}`}
      >
        {item.current ? (
          <span className="bg-primary/20 absolute inset-0 animate-ping rounded-full" />
        ) : null}
        <AppIcon
          className={item.current ? "text-primary" : "text-muted-foreground"}
          name={item.type === "work" ? "briefcase" : "graduation-cap"}
        />
      </div>

      <Card className="hover:border-primary/20 rounded-[1.4rem] p-6 transition-all duration-300">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="bg-primary/10 text-primary rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase">
            {item.period}
          </span>
          {item.current ? (
            <span className="font-mono text-[10px] tracking-[0.18em] text-emerald-500 uppercase">
              Current
            </span>
          ) : null}
        </div>
        <h3 className="font-display mb-1 text-lg font-bold">{item.title}</h3>
        <p className="text-muted-foreground mb-3 text-sm">
          {item.organization}
        </p>
        <p className="text-muted-foreground mb-4 text-sm leading-7">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              className="bg-muted text-muted-foreground rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </Card>
    </Reveal>
  );
}
