import * as React from "react";
import { experiences } from "@/data/experience";
import { SectionHeader } from "@/components/shared/section-header";

export function Experience() {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Present";
    const [year, month] = dateStr.split("-");
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const monthIndex = parseInt(month, 10) - 1;
    return `${months[monthIndex] || month} ${year}`;
  };

  return (
    <section id="experience" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          title="Experience"
          description="Career history and engineering roles."
        />

        <div className="flex flex-col gap-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-3">
              {/* Header row */}
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <span className="text-xs text-muted-foreground">at</span>
                  <span className="text-xs font-medium text-foreground">
                    {exp.company}
                  </span>
                </div>

                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                </span>
              </div>

              {/* Description bullets */}
              <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-muted-foreground">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border/80 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
