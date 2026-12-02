import { ArrowDown, ArrowDownRight, ArrowUpRight, Circle, Mouse } from "lucide-react";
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
          <div className="border-border bg-surface/75 text-muted mb-8 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-sm transition-colors duration-200 hover:border-accent/70 hover:text-accent">
            <Circle size={7} className="fill-success text-success" aria-hidden="true" />{availability}
          </div>
          <p className="text-muted mb-3 text-base font-medium sm:text-lg">{greeting}</p>
          <h1 className="text-foreground max-w-[650px] text-[clamp(3.2rem,7vw,5rem)] leading-[0.98] font-semibold tracking-[-0.065em]">{title}<span className="text-accent">.</span></h1>
          <p className="text-muted mt-7 max-w-[560px] text-base leading-8 sm:text-lg">{description}</p>
          <div className="mt-9 flex max-w-[220px] flex-col gap-3">
            <Link href="#projects" className="bg-accent hover:bg-accent-hover inline-flex min-h-12 items-center justify-between rounded-xl px-5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(113,103,248,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(113,103,248,0.3)] focus-visible:outline-offset-4">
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
          <div className="hero-glow absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_34%_32%,rgba(113,103,248,0.42),transparent_54%),radial-gradient(circle_at_70%_68%,rgba(83,216,245,0.2),transparent_48%)] blur-3xl" />
          <div className="hero-orbit hero-orbit-one border-accent/20 absolute inset-[10%] rounded-full border" />
          <div className="hero-orbit hero-orbit-two border-cyan/25 absolute inset-[20%] rotate-[-28deg] rounded-[42%] border" />
          <div className="hero-orbit hero-orbit-three border-violet/30 absolute inset-[25%] rotate-[32deg] rounded-[38%] border" />
          <div className="hero-core relative size-[48%] rounded-[34%] border border-white/10 bg-[radial-gradient(circle_at_32%_25%,rgba(167,139,250,0.9),rgba(113,103,248,0.5)_34%,rgba(16,18,29,0.92)_76%)] shadow-[inset_-18px_-22px_48px_rgba(5,7,18,0.55),0_0_90px_rgba(113,103,248,0.2)]">
            <div className="absolute inset-[15%] rounded-[32%] border border-white/15" />
            <div className="bg-cyan hero-core-light absolute top-[22%] left-[24%] size-3 rounded-full shadow-[0_0_24px_rgba(83,216,245,0.85)]" />
          </div>
          <div className="hero-particle hero-particle-one bg-violet absolute top-[21%] right-[19%] size-3 rounded-full shadow-[0_0_22px_rgba(167,139,250,0.9)]" />
          <div className="hero-particle hero-particle-two bg-cyan absolute bottom-[22%] left-[17%] size-2 rounded-full shadow-[0_0_18px_rgba(83,216,245,0.8)]" />
        </div>
      </div>
      <a href="#projects" className="scroll-cue absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full px-3 py-2 text-muted transition-colors hover:text-accent focus-visible:text-accent" aria-label="Ниже — к проектам">
        <span className="text-[11px] font-medium tracking-wide">Ниже</span>
        <span className="mouse-icon" aria-hidden="true"><span /></span>
        <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
      </a>
    </section>
  );
}
