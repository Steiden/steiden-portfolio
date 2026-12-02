import { ProjectCard, type Project } from "@/entities/project";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

type ProjectSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  technologiesLabel: string;
  projects: readonly Project[];
};

export function ProjectSection({
  eyebrow,
  title,
  description,
  technologiesLabel,
  projects,
}: ProjectSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-12 max-w-[680px]">
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.18em]">{eyebrow}</p>
          <h2
            id="projects-title"
            className="text-foreground text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted mt-4 text-base leading-7">{description}</p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} technologiesLabel={technologiesLabel} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
