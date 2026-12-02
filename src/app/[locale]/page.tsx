import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/entities/project";
import { AboutSection } from "@/widgets/about-section";
import { ProjectSection } from "@/widgets/project-section";
import { HeroSection } from "@/widgets/hero-section";
import type { Locale } from "@/shared/config/i18n/routing";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const typedLocale = locale as Locale;

  setRequestLocale(typedLocale);

  const [hero, projects, about] = await Promise.all([
    getTranslations("hero"),
    getTranslations("projects"),
    getTranslations("about"),
  ]);

  return (
    <main>
      <HeroSection
        availability={hero("availability")}
        greeting={hero("greeting")}
        title={hero("title")}
        description={hero("description")}
        projectsButton={hero("projectsButton")}
        contactButton={hero("contactButton")}
        technologiesLabel={hero("technologiesLabel")}
        technologies={hero.raw("technologies") as string[]}
      />
      <ProjectSection
        eyebrow={projects("eyebrow")}
        title={projects("title")}
        description={projects("description")}
        technologiesLabel={projects("technologiesLabel")}
        projects={getProjects(typedLocale)}
      />
      <AboutSection
        eyebrow={about("eyebrow")}
        title={about("title")}
        paragraphs={about.raw("paragraphs") as string[]}
        focusAreas={about.raw("focusAreas") as { title: string; description: string }[]}
      />
    </main>
  );
}
