import type { Locale } from "@/shared/config/i18n/routing";
import { projectImages } from "./images";
import { projectsEn } from "./en";
import { projectsRu } from "./ru";

export const getProjects = (locale: Locale) => {
  const localizedProjects = locale === "ru" ? projectsRu : projectsEn;

  // Keep image paths shared so screenshots only need to be configured once.
  return localizedProjects.map((project) => ({
    ...project,
    image: projectImages[project.id] ?? null,
  }));
};
