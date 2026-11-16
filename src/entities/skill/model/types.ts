export type Skill = {
  id: string;
  name: string;
  category: "frontend" | "backend" | "tools";
  level?: "familiar" | "confident" | "advanced";
};
