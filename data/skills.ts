export const levels = ["Core", "Hands-on", "Learning"] as const;
type SkillGroup = { category: string } & Record<
  (typeof levels)[number],
  string[]
>;

export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    Core: ["Java", "C#", "Dart", "SQL"],
    "Hands-on": ["JavaScript", "TypeScript", "Python", "C", "C++"],
    Learning: ["Go"],
  },
  {
    category: "Frontend Development",
    Core: [],
    "Hands-on": ["HTML", "CSS", "React", "Tailwind CSS"],
    Learning: ["Next.js"],
  },
  {
    category: "Backend Development",
    Core: [".NET", "ASP.NET Core", "Entity Framework"],
    "Hands-on": ["Node.js", "REST API"],
    Learning: ["Spring Boot"],
  },
  {
    category: "Mobile Development",
    Core: ["Flutter", "Android Development"],
    "Hands-on": [],
    Learning: [],
  },
  {
    category: "Databases & Cloud",
    Core: ["Firebase", "Microsoft SQL Server", "MySQL"],
    "Hands-on": [],
    Learning: ["PostgreSQL", "AWS"],
  },
  {
    category: "DevOps & Development Tools",
    Core: ["Git", "GitHub", "GitHub Actions"],
    "Hands-on": ["Docker", "Postman"],
    Learning: ["Vercel"],
  },
  {
    category: "AI & AI-Assisted Development",
    Core: ["Google Gemini"],
    "Hands-on": ["Claude Code", "Codex", "GitHub Copilot", "ChatGPT"],
    Learning: ["OpenAI API"],
  },
  {
    category: "Design & Project Management",
    Core: ["Agile", "Scrum"],
    "Hands-on": ["Figma"],
    Learning: ["Jira"],
  },
];

export const learning = skills.flatMap((group) => group.Learning);
