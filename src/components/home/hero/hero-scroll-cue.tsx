import { ArrowDown } from "lucide-react";

import { Reveal } from "@/components/home/shared/reveal";

export function HeroScrollCue() {
  return (
    <Reveal
      className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      delay={0.65}
    >
      <a className="group flex flex-col items-center gap-2" href="#about">
        <span className="text-muted-foreground/60 font-mono text-[10px] tracking-[0.22em] uppercase">
          Scroll
        </span>
        <ArrowDown
          className="text-muted-foreground/50 animate-bounce"
          size={14}
        />
      </a>
    </Reveal>
  );
}
