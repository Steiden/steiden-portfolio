export type ProjectLink = Readonly<{
  label: string;
  href: string;
  kind: "github" | "demo";
}>;

export type ProjectContent = Readonly<{
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  technologies: readonly string[];
  links?: readonly ProjectLink[];
}>;

export type Project = ProjectContent &
  Readonly<{
    image: string | null;
  }>;
