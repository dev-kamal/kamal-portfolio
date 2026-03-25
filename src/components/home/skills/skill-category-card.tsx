import { Reveal } from "@/components/home/shared/reveal";
import { Card } from "@/components/ui/card";
import type { SkillCategory } from "@/types/portfolio";

import { SkillMeter } from "./skill-meter";

type SkillCategoryCardProps = {
  category: SkillCategory;
  index: number;
};

export function SkillCategoryCard({ category, index }: SkillCategoryCardProps) {
  return (
    <Reveal delay={index * 0.12}>
      <Card className="hover:border-primary/20 h-full rounded-[1.4rem] p-6 transition-all duration-300">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">{category.title}</h3>
          <span
            className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${category.accent}`}
          />
        </div>

        {category.skills.map((skill, skillIndex) => (
          <SkillMeter
            accent={category.accent}
            delay={0.25 + skillIndex * 0.08}
            key={skill.name}
            skill={skill}
          />
        ))}
      </Card>
    </Reveal>
  );
}
