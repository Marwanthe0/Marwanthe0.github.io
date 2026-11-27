import * as React from "react";
import { MapPin, CalendarDays } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { AvatarImage } from "@/components/shared/avatar-image";

export function About() {
  return (
    <section id="about" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          title="About"
          description="Background, focus areas, and what I care about in engineering."
        />

        <div className="flex flex-col gap-6 sm:flex-row sm:gap-10">
          {/* Avatar */}
          <div className="flex shrink-0 flex-col items-start gap-3">
            <AvatarImage />

            {/* Meta pills */}
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3" strokeWidth={1.5} />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3" strokeWidth={1.5} />
                {personalInfo.stats.yearsOfExperience}+ years experience
              </span>
            </div>
          </div>

          {/* Bio */}
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
            <p>{personalInfo.bio}</p>
            <p>
              On the frontend, I work extensively with React, Next.js, and TypeScript,
              paying close attention to performance, Core Web Vitals, and keyboard
              accessibility. On the backend, I design APIs and services using Node.js,
              PostgreSQL, and Redis.
            </p>
            <p>
              Outside of work, I contribute to open-source tooling, experiment with
              systems programming, and write technical notes on software architecture.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 rounded-xl border border-border bg-card p-4 sm:gap-8">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
              {personalInfo.stats.yearsOfExperience}+
            </span>
            <span className="text-xs text-muted-foreground">Years experience</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
              {personalInfo.stats.projectsCompleted}
            </span>
            <span className="text-xs text-muted-foreground">Projects shipped</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
              {personalInfo.stats.openSourceContributions}
            </span>
            <span className="text-xs text-muted-foreground">OSS contributions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
