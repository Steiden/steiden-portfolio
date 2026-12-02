import type { Project } from "../types";

export const projectsEn: Project[] = [
  {
    id: "tepay",
    title: "Tepay",
    category: "Platform for Minecraft servers",
    description:
      "Development of an MVP for an online payment and in-game product management service. Implemented the user-facing area, server owner dashboard, shopping cart, and role-based access control.",
    role: "Frontend / Backend Developer",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Playwright"],
    // Add the image to public/images/projects and set its path here.
    image: null,
  },
  {
    id: "machinestore",
    title: "Machinestore",
    category: "Commercial online store",
    description:
      "Maintenance and development of an existing online store as part of DartAgency projects. Improved existing interfaces and the product search algorithm across nested categories.",
    role: "Frontend Developer",
    technologies: ["JavaScript", "HTML", "CSS", "PHP", "MODX Revolution"],
    // Add the image to public/images/projects and set its path here.
    image: null,
  },
];
