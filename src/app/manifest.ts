import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Steiden — Frontend Developer",
    short_name: "Steiden",
    description: "Personal portfolio of a Frontend Developer focused on React and Next.js.",
    start_url: "/ru",
    scope: "/",
    display: "standalone",
    background_color: "#0B0C14",
    theme_color: "#7167F8",
    lang: "ru",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
