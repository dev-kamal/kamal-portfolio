import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/home/shared/reveal";
import { SectionLabel } from "@/components/home/shared/section-label";
import type { PortfolioSnapshot } from "@/types/portfolio";

import { SkillCategoryCard } from "./skill-category-card";

type SkillsSectionProps = {
  skills: PortfolioSnapshot["skills"];
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section className="section-padding relative" id="skills">
      <PageShell>
        <Reveal>
          <SectionLabel label="Skills" number="02" />
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-display max-w-3xl text-3xl md:text-5xl">
              {skills.title}
            </h2>
            <p className="text-muted-foreground max-w-sm text-sm leading-7">
              {skills.description}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {skills.categories.map((category, index) => (
            <SkillCategoryCard
              category={category}
              index={index}
              key={category.title}
            />
          ))}
        </div>
      </PageShell>
    </section>
  );
}
