import * as React from "react";
import { skillsByCategory } from "@/data/skills";
import { SectionHeader } from "@/components/shared/section-header";

const CATEGORY_LABELS: Record<string, string> = {
  frontend: "Frontend & UI",
  backend: "Backend & Systems",
  tools: "Tooling & Infra",
  design: "Design & UX",
  other: "Other",
};

const CATEGORY_ORDER = ["frontend", "backend", "tools", "design", "other"];

export function Skills() {
  const orderedCategories = CATEGORY_ORDER.filter((cat) => skillsByCategory[cat]);

  return (
    <section id="skills" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        <SectionHeader
          title="Skills"
          description="Technologies and tools I use on a daily basis."
        />

        <div className="flex flex-col gap-6">
          {orderedCategories.map((category) => {
            const items = skillsByCategory[category];
            return (
              <div key={category} className="flex flex-col gap-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {CATEGORY_LABELS[category] ?? category}
                </span>

                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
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
