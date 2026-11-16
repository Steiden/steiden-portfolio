export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string[];
  technologies: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
};
