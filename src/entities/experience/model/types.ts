export type Experience = Readonly<{
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  details: readonly string[];
  note?: string;
}>;
