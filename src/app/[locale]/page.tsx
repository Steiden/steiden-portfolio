import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/widgets/hero-section";
import type { Locale } from "@/shared/config/i18n/routing";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  setRequestLocale(locale as Locale);
  const t = await getTranslations("hero");

  return (
    <main>
      <HeroSection
        availability={t("availability")}
        greeting={t("greeting")}
        title={t("title")}
        description={t("description")}
        projectsButton={t("projectsButton")}
        contactButton={t("contactButton")}
        technologies={t("technologies")}
      />
    </main>
  );
}
