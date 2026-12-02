import type { SkillGroup } from "@/entities/skill";

type SkillsSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  groups: readonly SkillGroup[];
};

export function SkillsSection({ eyebrow, title, description, groups }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-12 max-w-[680px]">
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.18em]">{eyebrow}</p>
          <h2
            id="skills-title"
            className="text-foreground text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted mt-4 text-base leading-7">{description}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {groups.map((group, index) => (
            <article
              key={group.title}
              className="border-border bg-surface/55 group hover:border-accent/50 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(113,103,248,0.08)] sm:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-accent font-mono text-xs tracking-[0.16em] tabular-nums">
                  0{index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="bg-accent/70 size-1.5 rounded-full transition-transform duration-300 group-hover:scale-150"
                />
              </div>
              <h3 className="text-foreground group-hover:text-accent text-lg font-semibold tracking-tight transition-colors">
                {group.title}
              </h3>
              <ul aria-label={group.title} className="mt-5 flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="tech-badge border-border bg-background text-muted rounded-full border px-3 py-1.5 text-xs font-medium"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
