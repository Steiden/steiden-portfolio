import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/entities/project";
import { AboutSection } from "@/widgets/about-section";
import { ContactSection } from "@/widgets/contact-section";
import { ExperienceSection } from "@/widgets/experience-section";
import { HeroSection } from "@/widgets/hero-section";
import { ProjectSection } from "@/widgets/project-section";
import { SkillsSection } from "@/widgets/skills-section";
import { SiteFooter } from "@/widgets/site-footer";
import type { Locale } from "@/shared/config/i18n/routing";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const typedLocale = locale as Locale;

  setRequestLocale(typedLocale);

  const [hero, projects, about, skills, experience, contact, footer] = await Promise.all([
    getTranslations("hero"),
    getTranslations("projects"),
    getTranslations("about"),
    getTranslations("skills"),
    getTranslations("experience"),
    getTranslations("contact"),
    getTranslations("footer"),
  ]);

  return (
    <>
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
        <SkillsSection
          eyebrow={skills("eyebrow")}
          title={skills("title")}
          description={skills("description")}
          groups={skills.raw("groups") as { title: string; technologies: string[] }[]}
        />
        <ExperienceSection
          eyebrow={experience("eyebrow")}
          title={experience("title")}
          description={experience("description")}
          items={experience.raw("items") as {
            id: string;
            company: string;
            role: string;
            period: string;
            description: string;
            details: string[];
            note?: string;
          }[]}
        />
        <ContactSection
          eyebrow={contact("eyebrow")}
          title={contact("title")}
          description={contact("description")}
          name={contact("name")}
          buttonLabel={contact("buttonLabel")}
          telegramLabel={contact("telegram")}
          vkLabel={contact("vk")}
          emailLabel={contact("email")}
        />
      </main>
      <SiteFooter\n        copyright={footer("copyright")}\n        credit={footer("credit")}\n        socialLabel={footer("socialLabel")}\n      />
    </>
  );
}
