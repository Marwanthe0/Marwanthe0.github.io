import * as React from "react";
import { Award, Code2, Cpu, GraduationCap, Server, Trophy } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { credentials } from "@/data/credentials";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

const FOCUS_PILLARS = [
  {
    icon: Server,
    title: "Backend & Clean Architecture",
    detail: "Layered APIs in ASP.NET Core (.NET 10), EF Core, SQL Server, and FastAPI.",
  },
  {
    icon: Cpu,
    title: "Applied ML & Edge AI",
    detail: "scikit-learn, PyTorch, Gradio/Streamlit apps, and ESP-32 TinyML inference.",
  },
  {
    icon: Code2,
    title: "Algorithms & Systems",
    detail: `${personalInfo.metrics.problemsSolved} competitive programming problems solved in C++17/20 across 7 platforms.`,
  },
];

function getCredentialIcon(category: "education" | "certification" | "award") {
  switch (category) {
    case "education":
      return GraduationCap;
    case "certification":
      return Award;
    case "award":
      return Trophy;
  }
}

export function About() {
  return (
    <section id="about" className="w-full border-b border-border/80 py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          index="01"
          title="About"
          description="Academic background, engineering focus, and verified credentials."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Engineering Focus & Narrative */}
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-5 sm:p-6 lg:col-span-5">
            <div className="flex flex-col gap-3.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              <p>
                I am pursuing a B.Sc. in Computer Science and Engineering at{" "}
                <span className="font-medium text-foreground">
                  {personalInfo.university}
                </span>{" "}
                (<span className="font-mono text-sm tabular-nums text-foreground">CGPA {personalInfo.cgpa}</span>).
                My engineering work bridges structured backend systems with applied machine learning.
              </p>
              <p>
                I care about maintainable layering, automated testing with xUnit and Pytest,
                measurable ML evaluation, and algorithmic efficiency under constraints.
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-border/80 pt-5">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/50 text-foreground">
                      <Icon className="size-4" strokeWidth={1.5} />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">
                        {pillar.title}
                      </span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {pillar.detail}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-4">
              <span className="mr-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Exploring:
              </span>
              {personalInfo.currentlyLearning.map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="rounded-md px-2.5 py-1 font-mono text-xs font-normal"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right Column: Education, Certifications & Awards */}
          <div className="flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border bg-card lg:col-span-7">
            <div className="flex items-center justify-between bg-muted/35 px-5 py-3.5">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Education, Certifications & Contests
              </span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {credentials.length} entries
              </span>
            </div>

            {credentials.map((item) => {
              const Icon = getCredentialIcon(item.category);
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-2 p-5 transition-colors hover:bg-muted/20 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-muted-foreground">
                      <Icon className="size-4" strokeWidth={1.5} />
                    </span>
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-medium text-foreground">
                          {item.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className="rounded-md font-mono text-xs font-normal tabular-nums"
                        >
                          {item.metric}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.organization}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground/90">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 pl-11 font-mono text-xs tabular-nums text-muted-foreground sm:pl-0 sm:text-sm">
                    {item.period}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
