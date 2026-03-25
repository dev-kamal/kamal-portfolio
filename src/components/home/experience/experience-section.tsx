import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/home/shared/reveal";
import { SectionLabel } from "@/components/home/shared/section-label";
import type { PortfolioSnapshot } from "@/types/portfolio";

import { TimelineCard } from "./timeline-item";

type ExperienceSectionProps = {
  experience: PortfolioSnapshot["experience"];
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section className="section-padding relative" id="experience">
      <PageShell>
        <Reveal>
          <SectionLabel label="Journey" number="04" />
          <h2 className="text-display mb-14 max-w-3xl text-3xl md:text-5xl">
            {experience.title}
          </h2>
        </Reveal>

        <div className="relative">
          <div className="from-primary/50 via-border to-border absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b md:left-1/2 md:-translate-x-px" />
          {experience.items.map((item, index) => (
            <TimelineCard index={index} item={item} key={item.title} />
          ))}
        </div>
      </PageShell>
    </section>
  );
}
