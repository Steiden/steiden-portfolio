export type Skill = Readonly<{
  id: string;
  name: string;
  category: "frontend" | "backend" | "tools";
  level?: "familiar" | "confident" | "advanced";
}>;

export type SkillGroup = Readonly<{
  title: string;
  technologies: readonly string[];
}>;
