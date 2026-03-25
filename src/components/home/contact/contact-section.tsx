import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/home/shared/reveal";
import { SectionLabel } from "@/components/home/shared/section-label";
import type { PortfolioSnapshot } from "@/types/portfolio";

import { ContactForm } from "./contact-form";
import { ContactSidebar } from "./contact-sidebar";

type ContactSectionProps = {
  contact: PortfolioSnapshot["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section className="section-padding relative" id="contact">
      <PageShell>
        <Reveal>
          <SectionLabel label="Contact" number="05" />
          <h2 className="text-display mb-4 max-w-3xl text-3xl md:text-5xl">
            {contact.title}
          </h2>
          <p className="text-muted-foreground mb-14 max-w-md text-base leading-8">
            {contact.description}
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal delay={0.15}>
              <ContactForm />
            </Reveal>
          </div>
          <div className="lg:col-span-2">
            <Reveal delay={0.3}>
              <ContactSidebar contact={contact} />
            </Reveal>
          </div>
        </div>
      </PageShell>
    </section>
  );
}
