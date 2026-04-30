import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";

import { Card } from "@/components/ui/card";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group hover:border-primary/20 h-full overflow-hidden rounded-[1.4rem] p-0 transition-all duration-300">
      <div
        className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${project.accent}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        ) : (
          <span className="text-display text-foreground/10 text-6xl">
            {project.number}
          </span>
        )}
        <div className="bg-background/70 absolute inset-0 flex items-center justify-center gap-3 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <a
            className="glass-card flex h-10 w-10 items-center justify-center rounded-xl"
            href={project.githubUrl}
            rel="noreferrer"
            target="_blank"
          >
            <Github size={16} />
          </a>
          <a
            className="glass-card flex h-10 w-10 items-center justify-center rounded-xl"
            href={project.liveUrl}
            rel="noreferrer"
            target="_blank"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display mb-2 text-base font-bold">
          {project.title}
        </h3>
        <p className="text-muted-foreground mb-4 text-sm leading-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              className="bg-muted text-muted-foreground rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
