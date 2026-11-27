import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Frontend
  { name: "TypeScript", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Radix UI", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Go", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Redis", category: "backend" },
  { name: "GraphQL", category: "backend" },

  // Tools
  { name: "Docker", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "GitHub Actions", category: "tools" },
  { name: "Linux", category: "tools" },
  { name: "Playwright", category: "tools" },
];

export const skillsByCategory = skills.reduce(
  (acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  },
  {} as Record<string, Skill[]>
);
