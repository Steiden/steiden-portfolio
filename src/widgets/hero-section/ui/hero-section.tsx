import { ArrowDown, ArrowDownRight, ArrowUpRight, Circle } from "lucide-react";
import { Link } from "@/shared/config/i18n/navigation";

type HeroSectionProps = {
  availability: string;
  greeting: string;
  title: string;
  description: string;
  projectsButton: string;
  scrollLabel: string;
  contactButton: string;
  technologiesLabel: string;
  technologies: readonly string[];
};

export function HeroSection({ availability, greeting, title, description, projectsButton, scrollLabel, contactButton, technologiesLabel, technologies }: HeroSectionProps) {
  return (
    <section id="home" className="relative isolate flex min-h-[calc(100svh-76px)] scroll-mt-24 items-center overflow-hidden px-5 py-20 sm:px-8 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_44%,rgba(113,103,248,0.12),transparent_42%)]" />
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="relative z-10 max-w-[590px] motion-section">
          <div className="select-none border-border bg-surface/75 text-muted mb-8 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-sm transition-colors duration-200 hover:border-accent/70 hover:text-accent">
            <Circle size={7} className="fill-success text-success" aria-hidden="true" />{availability}
          </div>
          <p className="text-muted mb-3 text-base font-medium sm:text-lg">{greeting}</p>
          <h1 className="text-foreground max-w-[650px] text-[clamp(3.2rem,7vw,5rem)] leading-[0.98] font-semibold tracking-[-0.065em]">{title}<span className="text-accent">.</span></h1>
          <p className="text-muted mt-7 max-w-[560px] text-base leading-8 sm:text-lg">{description}</p>
          <div className="mt-9 flex max-w-[220px] flex-col gap-3">
            <Link href="#projects" className="bg-accent-button text-on-accent hover:bg-accent-button-hover inline-flex min-h-12 items-center justify-between rounded-xl px-5 text-sm font-semibold shadow-[0_8px_28px_rgba(89,79,219,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(89,79,219,0.22)] focus-visible:outline-offset-4">
              {projectsButton}<ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#contact" className="border-border bg-surface/70 text-foreground hover:border-accent hover:text-accent inline-flex min-h-12 items-center justify-between rounded-xl border px-5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-offset-4">
              {contactButton}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8">
            <p className="text-muted mb-3 font-mono text-[11px] tracking-[0.14em] uppercase">{technologiesLabel}</p>
            <ul aria-label={technologiesLabel} className="flex flex-wrap gap-2">
              {technologies.map((technology) => <li key={technology} className="tech-badge border-border bg-surface/75 text-muted rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200">{technology}</li>)}
            </ul>
          </div>
        </div>

        <div className="hero-art relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center" aria-hidden="true">
          <div className="hero-object-aura absolute inset-[9%] rounded-full" />
          <div className="hero-object-ring absolute left-1/2 top-1/2 h-[35%] w-[116%] rounded-[50%] border" />
          <div className="hero-object relative aspect-[0.88] w-[48%]">
            <div className="hero-object-inner absolute inset-[13%] rounded-[42%_58%_61%_39%/45%_43%_57%_55%]" />
            <div className="hero-object-highlight absolute" />
            <div className="hero-object-glint absolute" />
          </div>
          <div className="hero-object-shadow absolute bottom-[17%] left-1/2 h-[9%] w-[42%] rounded-full" />
        </div>
      </div>
      <a href="#projects" className="scroll-cue absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full px-3 py-2 text-muted transition-colors hover:text-accent focus-visible:text-accent" aria-label={scrollLabel}>
        <span className="mouse-icon" aria-hidden="true" />
        <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
      </a>
    </section>
  );
}
