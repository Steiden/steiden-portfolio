export type ProjectLink = Readonly<{
  label: string;
  href: string;
  kind: "github" | "demo";
}>;

export type Project = Readonly<{
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  technologies: readonly string[];
  image: string | null;
  links?: readonly ProjectLink[];
}>;
