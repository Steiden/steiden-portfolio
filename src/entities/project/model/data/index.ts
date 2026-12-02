import type { Locale } from "@/shared/config/i18n/routing";
import { projectsEn } from "./en";
import { projectsRu } from "./ru";

export const getProjects = (locale: Locale) =>
  locale === "ru" ? projectsRu : projectsEn;
