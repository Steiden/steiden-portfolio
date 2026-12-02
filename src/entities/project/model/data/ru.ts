import type { Project } from "../types";

export const projectsRu: Project[] = [
  {
    id: "tepay",
    title: "Tepay",
    category: "Платформа для Minecraft-серверов",
    description:
      "Разработка MVP сервиса онлайн-платежей и управления игровыми товарами. Реализованы пользовательская часть, личный кабинет владельца сервера, корзина и разграничение ролей.",
    role: "Frontend / Backend Developer",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Playwright"],
    // Добавь изображение в public/images/projects и укажи путь здесь.
    image: null,
  },
  {
    id: "machinestore",
    title: "Machinestore",
    category: "Коммерческий интернет-магазин",
    description:
      "Поддержка и развитие существующего интернет-магазина в рамках DartAgency. Доработка интерфейсов и улучшение алгоритма поиска товаров во вложенных категориях.",
    role: "Frontend Developer",
    technologies: ["JavaScript", "HTML", "CSS", "PHP", "MODX Revolution"],
    // Добавь изображение в public/images/projects и укажи путь здесь.
    image: null,
  },
];
