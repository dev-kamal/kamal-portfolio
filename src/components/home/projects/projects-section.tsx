import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/home/shared/reveal";
import { SectionLabel } from "@/components/home/shared/section-label";
import type { PortfolioSnapshot } from "@/types/portfolio";

import { ProjectsBrowser } from "./projects-browser";

type ProjectsSectionProps = {
  projects: PortfolioSnapshot["projects"];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="section-padding relative" id="projects">
      <PageShell>
        <Reveal>
          <SectionLabel label="Work" number="03" />
        </Reveal>
        <ProjectsBrowser items={projects.items} title={projects.title} />
      </PageShell>
    </section>
  );
}
