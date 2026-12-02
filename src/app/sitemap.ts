import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://steiden.ru";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: `${siteUrl}/ru`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { ru: `${siteUrl}/ru`, en: `${siteUrl}/en` } },
    },
    {
      url: `${siteUrl}/en`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { ru: `${siteUrl}/ru`, en: `${siteUrl}/en` } },
    },
  ];
}
