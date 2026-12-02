import { ArrowUpRight } from "lucide-react";

type ExperienceItem = Readonly<{
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  details: readonly string[];
  note?: string;
}>;

type ExperienceSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ExperienceItem[];
};

export function ExperienceSection({ eyebrow, title, description, items }: ExperienceSectionProps) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-12 max-w-[680px]">
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 id="experience-title" className="text-3xl font-semibold leading-tight tracking-[-0.045em] text-foreground sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-muted">{description}</p>
        </div>
        <div className="border-border border-t">
          {items.map((item, index) => (
            <article key={item.id} className="border-border grid gap-5 border-b py-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 lg:py-10">
              <div className="flex items-start justify-between gap-4 md:block">
                <p className="font-mono text-xs leading-6 tracking-[0.08em] text-muted">{item.period}</p>
                <span className="font-mono text-xs tabular-nums text-accent md:mt-4 md:block">0{index + 1}</span>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{item.company}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.role}</p>
                  </div>
                  <ArrowUpRight size={18} className="text-muted hidden md:block" aria-hidden="true" />
                </div>
                <p className="mt-4 max-w-[760px] text-sm leading-7 text-muted">{item.description}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex gap-2 text-sm leading-6 text-muted">
                      <span aria-hidden="true" className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" />
                      {detail}
                    </li>
                  ))}
                </ul>
                {item.note ? <p className="border-accent/25 bg-accent-soft/50 mt-5 rounded-xl border-l-2 px-4 py-3 text-xs leading-6 text-muted">{item.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
