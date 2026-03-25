"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Reveal } from "@/components/home/shared/reveal";
import type { Project } from "@/types/portfolio";

import { FeaturedProject } from "./featured-project";
import { ProjectCard } from "./project-card";
import { ProjectFilters } from "./project-filters";

type ProjectsBrowserProps = {
  items: Project[];
  title: string;
};

export function ProjectsBrowser({ items, title }: ProjectsBrowserProps) {
  const filters = ["All", ...new Set(items.map((item) => item.category))];
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <Reveal>
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-display max-w-3xl text-3xl md:text-5xl">
              {title}
            </h2>
          </div>
          <ProjectFilters
            active={active}
            filters={filters}
            onSelect={setActive}
          />
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          initial={{ opacity: 0, y: 18 }}
          key={active}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          {filtered[0] ? (
            <Reveal>
              <FeaturedProject project={filtered[0]} />
            </Reveal>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(1).map((project, index) => (
              <Reveal delay={index * 0.08} key={project.title}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
