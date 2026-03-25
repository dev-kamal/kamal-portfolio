import { Reveal } from "@/components/home/shared/reveal";
import { AppIcon } from "@/components/home/shared/app-icon";
import { Card } from "@/components/ui/card";
import type { ServiceCard } from "@/types/portfolio";

type ServicesGridProps = {
  items: ServiceCard[];
};

export function ServicesGrid({ items }: ServicesGridProps) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {items.map((item, index) => (
        <Reveal delay={0.15 + index * 0.08} key={item.title}>
          <Card className="hover:border-primary/20 h-full rounded-[1.3rem] p-5 transition-all duration-300">
            <div className="bg-primary/10 mb-3 flex h-10 w-10 items-center justify-center rounded-xl">
              <AppIcon className="text-primary" name={item.icon} size={18} />
            </div>
            <h3 className="font-display mb-2 text-sm font-semibold">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-6">
              {item.description}
            </p>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
