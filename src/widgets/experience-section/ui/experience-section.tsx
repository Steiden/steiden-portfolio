import type { Experience } from "@/entities/experience";
import { ArrowUpRight } from "lucide-react";

type ExperienceSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly Experience[];
};

export function ExperienceSection({ eyebrow, title, description, items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-12 max-w-[680px]">
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.18em]">{eyebrow}</p>
          <h2
            id="experience-title"
            className="text-foreground text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="text-muted mt-4 text-base leading-7">{description}</p>
        </div>
        <div className="border-border border-t">
          {items.map((item, index) => (
            <article
              key={item.id}
              className="border-border group grid gap-5 border-b py-8 transition-colors duration-200 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 lg:py-10"
            >
              <div className="flex items-start justify-between gap-4 md:block">
                <p className="text-muted font-mono text-xs leading-6 tracking-[0.08em]">
                  {item.period}
                </p>
                <span className="text-accent font-mono text-xs tabular-nums md:mt-4 md:block">
                  0{index + 1}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-foreground text-xl font-semibold tracking-tight transition-colors">
                      {item.company}
                    </h3>
                    <p className="text-accent mt-1 text-sm font-medium">{item.role}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted hidden transition-transform duration-200 md:block"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-muted mt-4 max-w-[760px] text-sm leading-7">
                  {item.description}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="text-muted flex gap-2 text-sm leading-6">
                      <span
                        aria-hidden="true"
                        className="bg-accent mt-[9px] size-1 shrink-0 rounded-full"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
                {item.note ? (
                  <p className="border-accent/25 bg-accent-soft/50 text-muted mt-5 rounded-xl border-l-2 px-4 py-3 text-xs leading-6">
                    {item.note}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
