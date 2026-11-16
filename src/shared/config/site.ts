export const siteConfig = {
  name: "Steiden",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  defaultLocale: "ru",
  locales: ["ru", "en"],
} as const;
