import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github, Image as ImageIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects, type Project } from "@/entities/project";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";
import { Link } from "@/shared/config/i18n/navigation";
import type { Locale } from "@/shared/config/i18n/routing";
import { SiteFooter } from "@/widgets/site-footer";

type ProjectPageProps = Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>;

const findProject = (locale: string, slug: string): Project | undefined =>
  getProjects(locale as Locale).find((project) => project.id === slug);

export async function generateStaticParams() {
  return getProjects("ru").map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = findProject(locale, slug);

  if (!project) {
    return {};
  }

  const projectUrl = `/${locale}/projects/${slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: projectUrl,
      languages: {
        ru: `/ru/projects/${slug}`,
        en: `/en/projects/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
      url: projectUrl,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale: requestedLocale, slug } = await params;
  const locale = requestedLocale as Locale;

  setRequestLocale(locale);

  const project = findProject(locale, slug);

  if (!project) {
    notFound();
  }

  const detailCount = project.details?.length ?? 0;
  const [t, footer] = await Promise.all([getTranslations("projects"), getTranslations("footer")]);

  return (
    <>
      <main id="main-content" tabIndex={-1} className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <article className="mx-auto w-full max-w-[1000px]">
          <Link
            href="/#projects"
            className="text-muted hover:text-accent inline-flex items-center gap-2 text-sm transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t("backToProjects")}
          </Link>

          <ScrollReveal>
            <header className="mt-12 max-w-[780px]">
              <p className="text-accent font-mono text-xs tracking-[0.16em]">{project.category}</p>
              <h1 className="text-foreground mt-4 text-4xl leading-tight font-semibold tracking-[-0.055em] sm:text-6xl">
                {project.title}
              </h1>
              <p className="text-muted mt-5 text-base leading-8 sm:text-lg">
                {project.description}
              </p>
              <p className="text-foreground mt-4 text-sm font-medium">{project.role}</p>
              <ul aria-label={t("technologiesLabel")} className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="tech-badge border-border bg-surface text-muted rounded-full border px-3 py-1.5 text-xs font-medium"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </header>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="border-border bg-background-secondary relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1000px"
                  className="object-cover"
                />
              ) : (
                <div className="text-muted absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_50%_45%,rgba(113,103,248,0.18),transparent_58%)]">
                  <ImageIcon size={32} strokeWidth={1.2} aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.18em]">
                    {project.title.toUpperCase()}
                  </span>
                </div>
              )}
            </div>
          </ScrollReveal>

          {project.status ? (
            <ScrollReveal delay={0.08}>
              <p className="border-accent/30 bg-accent-soft/50 text-muted mt-8 rounded-xl border-l-2 px-5 py-4 text-sm leading-7">
                {project.status}
              </p>
            </ScrollReveal>
          ) : null}

          <div className="mt-14 space-y-12">
            {project.details?.map((section, index) => (
              <ScrollReveal key={section.title} delay={index * 0.06}>
                <section className="grid gap-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-10">
                  <p className="text-accent font-mono text-xs tracking-[0.14em] tabular-nums">
                    0{index + 1} / {detailCount.toString().padStart(2, "0")}
                  </p>
                  <div>
                    <h2 className="text-foreground text-xl font-semibold tracking-tight">
                      {section.title}
                    </h2>
                    <p className="text-muted mt-3 text-sm leading-8">{section.description}</p>
                    {section.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="text-muted flex gap-3 text-sm leading-7">
                            <span
                              aria-hidden="true"
                              className="bg-accent mt-3 size-1 shrink-0 rounded-full"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>
              </ScrollReveal>
            ))}
          </div>

          {project.links?.length ? (
            <div className="border-border mt-14 flex flex-wrap gap-3 border-t pt-8">
              {project.links.map((link) => {
                const Icon = link.kind === "github" ? Github : ArrowUpRight;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border-border hover:border-accent/50 hover:text-accent text-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
                  >
                    {link.label}
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          ) : null}

          <div className="border-border mt-16 border-t pt-8">
            <Link
              href="/#projects"
              className="text-muted hover:text-accent inline-flex items-center gap-2 text-sm transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {t("backToProjects")}
            </Link>
          </div>
        </article>
      </main>
      <ScrollReveal>
        <SiteFooter
          copyright={footer("copyright")}
          credit={footer("credit")}
          socialLabel={footer("socialLabel")}
        />
      </ScrollReveal>
    </>
  );
}
