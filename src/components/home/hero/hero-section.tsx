import { PageShell } from "@/components/layout/page-shell";
import { Marquee } from "@/components/home/shared/marquee";
import { Reveal } from "@/components/home/shared/reveal";
import type { HeroContent } from "@/types/portfolio";

import { HeroBackground } from "./hero-background";
import { HeroCtaRow } from "./hero-cta-row";
import { HeroIntro } from "./hero-intro";
import { HeroScrollCue } from "./hero-scroll-cue";
import { HeroSocialLinks } from "./hero-social-links";

type HeroSectionProps = {
  hero: HeroContent;
};

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <HeroBackground />

      <PageShell>
        <div className="relative z-10 flex min-h-screen items-center py-28">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center lg:items-start">
            <HeroIntro hero={hero} />
            <Reveal className="mt-10" delay={0.4}>
              <HeroCtaRow hero={hero} />
            </Reveal>
            <Reveal delay={0.5}>
              <HeroSocialLinks items={hero.socialLinks} />
            </Reveal>
          </div>
        </div>
      </PageShell>

      <div className="absolute inset-x-0 bottom-16">
        <Marquee items={hero.techStack} separator="✦" />
      </div>

      <HeroScrollCue />
    </section>
  );
}
