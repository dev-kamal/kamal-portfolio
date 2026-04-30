import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types/portfolio";

type FeaturedProjectProps = {
  project: Project;
};

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <Card className="group mb-6 grid overflow-hidden rounded-[1.6rem] p-0 md:grid-cols-2">
      <div
        className={`relative flex min-h-[280px] items-center justify-center bg-gradient-to-br ${project.accent} p-10 md:min-h-[360px]`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <span className="text-display text-foreground/10 text-[120px] md:text-[180px]">
            {project.number}
          </span>
        )}
        <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              className="bg-background/40 text-foreground/80 rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-[0.18em] uppercase backdrop-blur-sm"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center p-8 md:p-10">
        <span className="text-primary mb-2 font-mono text-xs tracking-[0.22em] uppercase">
          Featured Project
        </span>
        <h3 className="font-display mb-3 text-2xl md:text-3xl">
          {project.title}
        </h3>
        <p className="text-muted-foreground mb-6 text-sm leading-7 md:text-base">
          {project.description}
        </p>
        {
          (project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3">
              <Button asChild size="sm">
                <a href={project.liveUrl} rel="noreferrer" target="_blank">
                  Live Demo
                  <ArrowUpRight size={14} />
                </a>
              </Button>
              <Button asChild size="sm" variant="secondary">
                <a href={project.githubUrl} rel="noreferrer" target="_blank">
                  <Github size={14} />
                  Source
                </a>
              </Button>
            </div>
          )
        }
      </div>
    </Card>
  );
}
