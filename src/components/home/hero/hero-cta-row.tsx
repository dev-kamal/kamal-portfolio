import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/types/portfolio";

type HeroCtaRowProps = {
  hero: HeroContent;
};

export function HeroCtaRow({ hero }: HeroCtaRowProps) {
  return (
    <div className="mb-12 flex flex-wrap items-center justify-center gap-4 md:justify-start">
      <Button
        asChild
        className="min-w-[11.25rem] justify-center"
        size="lg"
        variant={hero.primaryCta.variant}
      >
        <a href={hero.primaryCta.href}>
          <Sparkles size={16} />
          {hero.primaryCta.label}
        </a>
      </Button>

      <Button
        asChild
        className="min-w-[9.5rem] justify-center"
        size="lg"
        variant={hero.secondaryCta.variant}
      >
        <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
      </Button>
    </div>
  );
}
