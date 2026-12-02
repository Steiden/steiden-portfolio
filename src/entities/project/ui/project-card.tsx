import Image from "next/image";
import { ArrowUpRight, Github, Image as ImageIcon } from "lucide-react";
import type { Project } from "../model/types";
import { Link } from "@/shared/config/i18n/navigation";

type ProjectCardProps = {
  project: Project;
  technologiesLabel: string;
};

export function ProjectCard({ project, technologiesLabel }: ProjectCardProps) {
  return (
    <article className="group min-w-0">
      <div className="border-border bg-background-secondary group-hover:border-accent/50 relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl border transition-all duration-300 group-hover:shadow-[0_18px_48px_rgba(113,103,248,0.12)]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(113,103,248,0.18),transparent_58%)]">
            <div className="border-accent/10 group-hover:border-accent/40 absolute inset-[8%] rounded-[1.4rem] border transition-colors duration-300" />
            <div className="text-muted group-hover:text-accent relative flex flex-col items-center gap-3 transition-colors duration-300">
              <ImageIcon size={28} strokeWidth={1.25} aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em]">
                {project.title.toUpperCase()}
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="text-muted flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <span className="font-mono tracking-[0.12em] uppercase">{project.category}</span>
        <span aria-hidden="true" className="bg-accent size-1 rounded-full" />
        <span>{project.role}</span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <h3 className="text-foreground text-xl font-semibold tracking-tight sm:text-2xl">
          <Link
            href={`/projects/${project.id}`}
            className="hover:text-accent inline-flex items-center gap-2 transition-colors"
          >
            {project.title}
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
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
                  className="border-border text-muted hover:border-accent hover:bg-accent-soft hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-all duration-200"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        ) : null}
      </div>
      <p className="text-muted mt-3 max-w-[620px] text-sm leading-7">{project.description}</p>
      <div className="mt-4">
        <p className="text-muted mb-2 font-mono text-[11px] tracking-[0.14em] uppercase">
          {technologiesLabel}
        </p>
        <ul aria-label={technologiesLabel} className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="tech-badge border-border bg-surface/70 text-muted rounded-full border px-2.5 py-1 text-[11px] font-medium"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
