import type { Experience } from "@/entities/experience";
import type { SkillGroup } from "@/entities/skill";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/entities/project";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";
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
      <main id="main-content" tabIndex={-1}>
        <ScrollReveal>
          <HeroSection
            availability={hero("availability")}
            greeting={hero("greeting")}
            title={hero("title")}
            description={hero("description")}
            projectsButton={hero("projectsButton")}
            scrollLabel={hero("scrollLabel")}
            contactButton={hero("contactButton")}
            technologiesLabel={hero("technologiesLabel")}
            technologies={hero.raw("technologies") as string[]}
          />
        </ScrollReveal>
        <ScrollReveal>
          <ProjectSection
            eyebrow={projects("eyebrow")}
            title={projects("title")}
            description={projects("description")}
            technologiesLabel={projects("technologiesLabel")}
            projects={getProjects(typedLocale)}
          />
        </ScrollReveal>
        <ScrollReveal>
          <AboutSection
            eyebrow={about("eyebrow")}
            title={about("title")}
            paragraphs={about.raw("paragraphs") as string[]}
            focusAreas={about.raw("focusAreas") as { title: string; description: string }[]}
          />
        </ScrollReveal>
        <ScrollReveal>
          <SkillsSection
            eyebrow={skills("eyebrow")}
            title={skills("title")}
            description={skills("description")}
            groups={skills.raw("groups") as SkillGroup[]}
          />
        </ScrollReveal>
        <ScrollReveal>
          <ExperienceSection
            eyebrow={experience("eyebrow")}
            title={experience("title")}
            description={experience("description")}
            items={experience.raw("items") as Experience[]}
          />
        </ScrollReveal>
        <ScrollReveal>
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
        </ScrollReveal>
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
