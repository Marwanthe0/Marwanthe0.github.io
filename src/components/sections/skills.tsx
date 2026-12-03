import * as React from "react";
import { Cpu, Layers, Terminal, Wrench } from "lucide-react";
import { skillsByCategory } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";

const CATEGORY_META: Record<
  SkillCategory,
  { label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }
> = {
  languages: { label: "Languages", icon: Terminal },
  "backend-web": { label: "Backend & Web", icon: Layers },
  "ml-data": { label: "ML & Data Science", icon: Cpu },
  tools: { label: "Tooling & Testing", icon: Wrench },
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
    <section id="skills" className="w-full border-b border-border/80 py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          index="04"
          title="Tech Stack"
          description="Languages, backend frameworks, machine learning libraries, and developer tools."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {orderedCategories.map((category) => {
            const items = skillsByCategory[category];
            const meta = CATEGORY_META[category];
            const Icon = meta.icon;

            return (
              <div
                key={category}
                className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/25"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-md border border-border bg-muted/50 text-foreground">
                      <Icon className="size-4" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-sm font-medium text-foreground">
                      {meta.label}
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center rounded-md border border-border/80 bg-muted/40 px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:border-foreground/30 hover:bg-muted sm:text-sm"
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
