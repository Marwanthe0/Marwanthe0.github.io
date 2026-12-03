import * as React from "react";
import { MapPin, GraduationCap, BookOpen, Award } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { credentials } from "@/data/credentials";
import { SectionHeader } from "@/components/shared/section-header";
import { AvatarImage } from "@/components/shared/avatar-image";
import { Badge } from "@/components/ui/badge";

export function About() {
  return (
    <section id="about" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          title="About"
          description="Academic background, engineering focus, and certifications."
        />

        <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
          {/* Avatar and Key Meta */}
          <div className="flex shrink-0 flex-row items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
            <AvatarImage />

            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <GraduationCap className="size-3.5 shrink-0" strokeWidth={1.5} />
                {personalInfo.universityShort} (B.Sc. CSE)
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" strokeWidth={1.5} />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-muted-foreground">
                <BookOpen className="size-3.5 shrink-0" strokeWidth={1.5} />
                CGPA {personalInfo.cgpa}
              </span>
            </div>
          </div>

          {/* Narrative */}
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              I am pursuing my B.Sc. in Computer Science and Engineering at{" "}
              <span className="font-medium text-foreground">
                {personalInfo.university}
              </span>{" "}
              with a{" "}
              <span className="font-mono text-xs tabular-nums text-foreground">
                {personalInfo.cgpa}
              </span>{" "}
              CGPA. My work spans backend systems, machine learning applications,
              and algorithmic problem solving.
            </p>
            <p>
              On the backend, I build layered REST APIs with{" "}
              <span className="text-foreground">ASP.NET Core (.NET 10)</span>,{" "}
              <span className="text-foreground">Entity Framework Core</span>, and{" "}
              <span className="text-foreground">FastAPI</span>, paired with{" "}
              <span className="text-foreground">React</span> and{" "}
              <span className="text-foreground">SQL Server / SQLite</span>. In ML,
              I train and deploy classification models using{" "}
              <span className="text-foreground">scikit-learn</span>,{" "}
              <span className="text-foreground">PyTorch</span>, and on-device{" "}
              <span className="text-foreground">TinyML</span>.
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Currently studying:
              </span>
              {personalInfo.currentlyLearning.map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="rounded-md font-mono text-[11px] font-normal"
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Education, Certifications & Awards */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <Award className="size-3.5" strokeWidth={1.5} />
            <span>Education, Certifications & Contests</span>
          </div>

          <div className="divide-y divide-border rounded-lg border border-border bg-card">
            {credentials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1.5 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-medium text-foreground">
                      {item.title}
                    </h3>
                    <Badge
                      variant="outline"
                      className="rounded-md font-mono text-[11px] font-normal tabular-nums"
                    >
                      {item.metric}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.organization}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground/90">
                    {item.detail}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
