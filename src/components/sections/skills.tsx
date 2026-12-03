import * as React from "react";
import { skillsByCategory } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  languages: "Languages",
  "backend-web": "Backend & Web",
  "ml-data": "Machine Learning & Data Science",
  tools: "Tooling & Testing",
};

const CATEGORY_ORDER: SkillCategory[] = [
  "languages",
  "backend-web",
  "ml-data",
  "tools",
];

export function Skills() {
  const orderedCategories = CATEGORY_ORDER.filter((cat) => skillsByCategory[cat]);

  return (
    <section id="skills" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        <SectionHeader
          title="Tech Stack"
          description="Languages, frameworks, ML libraries, and engineering tools."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {orderedCategories.map((category) => {
            const items = skillsByCategory[category];
            return (
              <div
                key={category}
                className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {CATEGORY_LABELS[category]}
                </span>

                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center rounded-md border border-border/80 bg-muted/40 px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
