import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/entities/project";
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

  const [hero, projects] = await Promise.all([
    getTranslations("hero"),
    getTranslations("projects"),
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
        technologies={hero("technologies")}
      />
      <ProjectSection
        eyebrow={projects("eyebrow")}
        title={projects("title")}
        description={projects("description")}
        technologiesLabel={projects("technologiesLabel")}
        projects={getProjects(typedLocale)}
      />
    </main>
  );
}
