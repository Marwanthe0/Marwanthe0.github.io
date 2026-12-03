import type { Skill, SkillCategory } from "@/types";

export const skills: Skill[] = [
  // Languages
  { name: "C++ (C++17/20)", category: "languages" },
  { name: "Python", category: "languages" },
  { name: "C#", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "TypeScript", category: "languages" },
  { name: "SQL", category: "languages" },

  // Backend & Web
  { name: "ASP.NET Core (.NET 10)", category: "backend-web" },
  { name: "Entity Framework Core", category: "backend-web" },
  { name: "FastAPI", category: "backend-web" },
  { name: "React 19", category: "backend-web" },
  { name: "Next.js", category: "backend-web" },
  { name: "SQL Server", category: "backend-web" },
  { name: "SQLite", category: "backend-web" },
  { name: "Swagger / OpenAPI", category: "backend-web" },

  // ML & Data Science
  { name: "PyTorch", category: "ml-data" },
  { name: "scikit-learn", category: "ml-data" },
  { name: "TensorFlow", category: "ml-data" },
  { name: "pandas", category: "ml-data" },
  { name: "Gradio", category: "ml-data" },
  { name: "Streamlit", category: "ml-data" },
  { name: "TinyML / ESP-32", category: "ml-data" },

  // Tools & Engineering
  { name: "Git & GitHub", category: "tools" },
  { name: "Linux", category: "tools" },
  { name: "xUnit", category: "tools" },
  { name: "Pytest", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "VS Code", category: "tools" },
];

export const skillsByCategory = skills.reduce(
  (acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  },
  {} as Record<SkillCategory, Skill[]>
);
