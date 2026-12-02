import { ArrowDown, ArrowDownRight, ArrowUpRight, Circle } from "lucide-react";
import { Link } from "@/shared/config/i18n/navigation";
import { HeroArtwork } from "./hero-artwork";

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

export function HeroSection({
  availability,
  greeting,
  title,
  description,
  projectsButton,
  scrollLabel,
  contactButton,
  technologiesLabel,
  technologies,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-76px)] scroll-mt-24 items-center overflow-hidden px-5 py-20 sm:px-8 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_44%,rgba(113,103,248,0.12),transparent_42%)]"
      />

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="relative z-10 max-w-[590px] motion-section">
          <div className="mb-8 inline-flex select-none items-center gap-2.5 rounded-full border border-border bg-surface/75 px-3.5 py-2 text-xs font-medium text-muted shadow-sm transition-colors duration-200 hover:border-accent/70 hover:text-accent">
            <Circle size={7} className="fill-success text-success" aria-hidden="true" />
            {availability}
          </div>

          <p className="mb-3 text-base font-medium text-muted sm:text-lg">{greeting}</p>

          <h1
            id="hero-title"
            className="max-w-[650px] text-[clamp(3.2rem,7vw,5rem)] leading-[0.98] font-semibold tracking-[-0.065em] text-foreground"
          >
            {title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-7 max-w-[560px] text-base leading-8 text-muted sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex max-w-[220px] flex-col gap-3">
            <Link
              href="#projects"
              className="button-sheen inline-flex min-h-12 items-center justify-between rounded-xl bg-accent-button px-5 text-sm font-semibold text-on-accent shadow-[0_8px_28px_rgba(89,79,219,0.16)] transition-[background-color,box-shadow] duration-300 hover:bg-accent-button-hover hover:shadow-[0_12px_34px_rgba(89,79,219,0.24)] focus-visible:outline-offset-4"
            >
              {projectsButton}
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex min-h-12 items-center justify-between rounded-xl border border-border bg-surface/70 px-5 text-sm font-semibold text-foreground transition-[border-color,color,background-color,box-shadow] duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent focus-visible:outline-offset-4"
            >
              {contactButton}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              {technologiesLabel}
            </p>
            <ul aria-label={technologiesLabel} className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="tech-badge rounded-full border border-border bg-surface/75 px-3 py-1.5 text-xs font-medium text-muted transition-colors duration-200"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroArtwork />
      </div>

      <a
        href="#projects"
        className="scroll-cue absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full px-3 py-2 text-muted transition-colors hover:text-accent focus-visible:text-accent"
        aria-label={scrollLabel}
      >
        <span className="mouse-icon" aria-hidden="true" />
        <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
      </a>
    </section>
  );
}
