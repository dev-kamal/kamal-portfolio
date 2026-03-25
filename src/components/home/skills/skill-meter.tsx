"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import type { Skill } from "@/types/portfolio";

type SkillMeterProps = {
  accent: string;
  delay: number;
  skill: Skill;
};

export function SkillMeter({ accent, delay, skill }: SkillMeterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-40px", once: true });

  return (
    <div className="mb-4 last:mb-0" ref={ref}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">{skill.icon}</span>
          <span className="text-sm font-medium">{skill.name}</span>
        </div>
        <motion.span
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          className="text-muted-foreground font-mono text-[11px]"
          transition={{ delay: delay + 0.2 }}
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="bg-muted h-1.5 overflow-hidden rounded-full">
        <motion.div
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          className={`h-full rounded-full bg-gradient-to-r ${accent}`}
          transition={{ delay, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
