type HeroSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function HeroSection({ eyebrow, title, description }: HeroSectionProps) {
  return (
    <section className="relative isolate flex min-h-[82svh] items-center overflow-hidden px-6 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_30%,var(--accent-soft),transparent_55%)]"
      />
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-accent font-mono text-sm tracking-[0.2em]">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl">
          {title}
        </h1>
        <p className="text-muted mt-7 max-w-2xl text-lg leading-8">{description}</p>
      </div>
    </section>
  );
}
