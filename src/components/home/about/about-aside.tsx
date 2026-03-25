import { Reveal } from "@/components/home/shared/reveal";
import type { AboutContent } from "@/types/portfolio";

import { AboutStats } from "./about-stats";

type AboutAsideProps = {
  about: AboutContent;
};

export function AboutAside({ about }: AboutAsideProps) {
  return (
    <Reveal className="space-y-8" delay={0.2}>
      <div className="relative isolate mx-auto w-fit">
        <div className="glass-card relative h-64 w-64 overflow-hidden rounded-3xl md:h-72 md:w-72">
          <div className="from-primary/5 to-accent/5 flex h-full w-full items-center justify-center bg-gradient-to-br">
            <span className="gradient-text text-display text-7xl">
              {about.initials}
            </span>
          </div>
        </div>
        <div className="animate-spin-slow border-primary/15 absolute -inset-3 -z-10 rounded-3xl border border-dashed [animation-duration:40s]" />
        <div className="glass-card-strong absolute -right-3 -bottom-3 rounded-xl px-3 py-2">
          <p className="text-muted-foreground font-mono text-[10px] tracking-[0.2em] uppercase">
            Based in
          </p>
          <p className="font-display text-sm font-semibold">{about.location}</p>
        </div>
      </div>

      <AboutStats items={about.stats} />
    </Reveal>
  );
}
