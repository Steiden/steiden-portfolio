type FocusArea = Readonly<{
  title: string;
  description: string;
}>;

type AboutSectionProps = {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  focusAreas: readonly FocusArea[];
};

export function AboutSection({
  eyebrow,
  title,
  paragraphs,
  focusAreas,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 px-5 py-20 sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-12 max-w-[680px]">
          <p className="text-accent mb-4 font-mono text-xs tracking-[0.18em]">
            {eyebrow}
          </p>
          <h2
            id="about-title"
            className="text-foreground text-3xl leading-tight font-semibold tracking-[-0.045em] sm:text-4xl"
          >
            {title}
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div className="max-w-[620px] space-y-5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted text-base leading-8">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="divide-border divide-y">
            {focusAreas.map((area, index) => (
              <article
                key={area.title}
                className="grid grid-cols-[44px_1fr] gap-4 py-6 first:pt-0 last:pb-0"
              >
                <span className="text-accent pt-1 font-mono text-xs tabular-nums">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-foreground text-lg font-semibold tracking-tight">
                    {area.title}
                  </h3>
                  <p className="text-muted mt-2 text-sm leading-7">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
