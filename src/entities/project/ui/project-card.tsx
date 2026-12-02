import Image from "next/image";
import { ArrowUpRight, Github, Image as ImageIcon } from "lucide-react";
import type { Project } from "../model/types";

type ProjectCardProps = {
  project: Project;
  roleLabel: string;
};

export function ProjectCard({ project, roleLabel }: ProjectCardProps) {
  return (
    <article className="group min-w-0">
      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-background-secondary">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(113,103,248,0.18),transparent_58%)]">
            <div className="absolute inset-[8%] rounded-[1.4rem] border border-accent/10" />
            <div className="relative flex flex-col items-center gap-3 text-muted">
              <ImageIcon size={28} strokeWidth={1.25} aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em]">
                {project.title.toUpperCase()}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
        <span className="font-mono uppercase tracking-[0.12em]">{project.category}</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
        <span>{project.role}</span>
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {project.title}
        </h3>
        {project.links?.length ? (
          <div className="flex shrink-0 items-center gap-2">
            {project.links.map((link) => {
              const Icon = link.kind === "github" ? Github : ArrowUpRight;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label}: ${project.title}`}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        ) : null}
      </div>

      <p className="mt-3 max-w-[620px] text-sm leading-7 text-muted">
        {project.description}
      </p>

      <p className="mt-4 text-xs text-muted">
        <span className="sr-only">{roleLabel}: </span>
        {project.technologies.join(" · ")}
      </p>
    </article>
  );
}
