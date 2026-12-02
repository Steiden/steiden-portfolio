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
    status: "The MVP was completed. Further development is paused until the public launch.",
    details: [
      {
        title: "Overview",
        description:
          "Tepay is a service for Minecraft servers that allows server owners to create and sell digital products while players can purchase in-game items and privileges. The product was built from scratch with a colleague, with clients involved in product and technical discussions.",
      },
      {
        title: "Frontend development",
        description:
          "Implemented most of the user interface: more than 15 pages and 50 components, the shopping cart, personal account, and store management interfaces.",
        bullets: [
          "Building reusable components and pages with Next.js and TypeScript.",
          "Implementing the shopping cart and purchase flows.",
          "Server owner dashboard and product management.",
          "Role-aware interfaces and user actions.",
        ],
      },
      {
        title: "Backend and business logic",
        description:
          "Developed most of the server-side logic and database interactions using Prisma and PostgreSQL.",
        bullets: [
          "Working with APIs and server-side business logic.",
          "Designing and using the data structure.",
          "Implementing roles and access permissions.",
          "Handling core store and product management workflows.",
        ],
      },
      {
        title: "Testing",
        description: "Prepared automated checks for key user workflows.",
        bullets: [
          "Authentication and individual route checks.",
          "Unit, integration, and E2E tests.",
          "An E2E server-owner flow: sign in, view products, and create a product.",
        ],
      },
      {
        title: "Payment integration",
        description:
          "Contributed to the payment integration partially. The main implementation of this part was handled by my colleague.",
      },
    ],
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
    details: [
      {
        title: "Overview",
        description:
          "Machinestore is an existing commercial online store. My work was part of DartAgency projects and focused on maintaining and improving existing functionality.",
      },
      {
        title: "Frontend development",
        description:
          "Improved existing pages and components, fixed visual issues, and refined the interface across different devices.",
        bullets: [
          "Updating existing pages and components.",
          "Fixing visual issues.",
          "Adapting interfaces to different screen sizes.",
          "Maintaining cross-browser presentation.",
        ],
      },
      {
        title: "Catalog algorithm",
        description:
          "Reworked the product search algorithm for nested categories, improving data handling and search logic across nested arrays.",
      },
      {
        title: "Backend and CMS",
        description:
          "Handled minor PHP tasks and fixes while working with the existing MODX Revolution CMS.",
      },
    ],
    image: null,
  },
];
