import { ProjectCard, type Project } from "@/entities/project";

type ProjectSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  roleLabel: string;
  projects: readonly Project[];
};

export function ProjectSection({
  eyebrow,
  title,
  description,
  roleLabel,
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
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
          <h2
            id="projects-title"
            className="text-3xl leading-tight font-semibold tracking-[-0.045em] text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">{description}</p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} roleLabel={roleLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
