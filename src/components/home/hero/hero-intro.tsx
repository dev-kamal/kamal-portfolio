import { MapPin } from "lucide-react";

import { Reveal } from "@/components/home/shared/reveal";
import type { HeroContent } from "@/types/portfolio";

type HeroIntroProps = {
  hero: HeroContent;
};

export function HeroIntro({ hero }: HeroIntroProps) {
  return (
    <div className="max-w-4xl">
      <Reveal className="mb-8 flex justify-center lg:justify-start">
        <div className="glass-card inline-flex items-center gap-2.5 rounded-full px-4 py-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-muted-foreground text-xs font-medium tracking-wide">
            {hero.status}
          </span>
        </div>
      </Reveal>

      <Reveal className="text-muted-foreground mb-3 flex items-center justify-center gap-2 text-sm lg:justify-start">
        <MapPin aria-hidden="true" className="text-primary" size={14} />
        <span className="font-mono">{hero.location}</span>
      </Reveal>

      <Reveal className="mb-2 text-center lg:text-left" delay={0.1}>
        <h1 className="text-display text-5xl md:text-7xl lg:text-8xl">
          {hero.name}
        </h1>
      </Reveal>

      <Reveal className="mb-6 text-center lg:text-left" delay={0.2}>
        <h2 className="text-display text-4xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">{hero.role}</span>
        </h2>
      </Reveal>

      <Reveal className="mx-auto max-w-xl lg:mx-0" delay={0.3}>
        <p className="text-body text-muted-foreground text-center text-base leading-8 lg:text-left lg:text-lg">
          {hero.description}
        </p>
      </Reveal>
    </div>
  );
}
