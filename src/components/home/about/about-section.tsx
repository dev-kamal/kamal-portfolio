import { PageShell } from "@/components/layout/page-shell";
import type { AboutContent } from "@/types/portfolio";

import { AboutAside } from "./about-aside";
import { AboutCopy } from "./about-copy";
import { ServicesGrid } from "./services-grid";

type AboutSectionProps = {
  about: AboutContent;
};

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section className="section-padding relative" id="about">
      <PageShell>
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AboutCopy about={about} />
            <ServicesGrid items={about.services} />
          </div>

          <div className="lg:col-span-2 lg:self-center">
            <AboutAside about={about} />
          </div>
        </div>
      </PageShell>
    </section>
  );
}
