import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "Vortex Labs",
    role: "Senior Software Engineer",
    startDate: "2023-01",
    endDate: null,
    description: [
      "Led frontend architecture and API integration for cloud orchestration dashboard.",
      "Reduced bundle size by 42% through code splitting and tree-shaking optimization.",
      "Designed an internal design system component library adopted by 4 product teams.",
    ],
    techStack: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL"],
    location: "Dhaka, Bangladesh",
    type: "full-time",
  },
  {
    id: "exp-2",
    company: "ScaleOps",
    role: "Software Engineer",
    startDate: "2021-06",
    endDate: "2022-12",
    description: [
      "Built real-time telemetry tables and monitoring dashboards using WebSockets.",
      "Engineered automated CI/CD validation pipelines reducing deploy failure rate to under 1%.",
      "Collaborated with product engineers to implement WCAG 2.1 AA accessible workflows.",
    ],
    techStack: ["TypeScript", "React", "Node.js", "Docker", "Redis"],
    location: "Remote",
    type: "full-time",
  },
];
