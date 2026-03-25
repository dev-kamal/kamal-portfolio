import { Reveal } from "@/components/home/shared/reveal";
import { SectionLabel } from "@/components/home/shared/section-label";
import type { AboutContent } from "@/types/portfolio";

type AboutCopyProps = {
  about: AboutContent;
};

export function AboutCopy({ about }: AboutCopyProps) {
  return (
    <Reveal>
      <SectionLabel label="About" number="01" />
      <h2 className="text-display mb-6 max-w-3xl text-3xl md:text-5xl">
        {about.title}
      </h2>

      <div className="text-muted-foreground space-y-5 text-base leading-8 md:text-lg">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Reveal>
  );
}
