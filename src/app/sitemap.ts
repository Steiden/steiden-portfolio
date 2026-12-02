import type { MetadataRoute } from "next";
import { getProjects } from "@/entities/project";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://steiden.ru";
const locales = ["ru", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const homePages = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: { ru: `${siteUrl}/ru`, en: `${siteUrl}/en` },
    },
  }));
  const projectPages = locales.flatMap((locale) =>
    getProjects(locale).map((project) => ({
      url: `${siteUrl}/${locale}/projects/${project.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          ru: `${siteUrl}/ru/projects/${project.id}`,
          en: `${siteUrl}/en/projects/${project.id}`,
        },
      },
    })),
  );

  return [...homePages, ...projectPages];
}
