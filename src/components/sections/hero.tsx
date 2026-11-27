import * as React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/shared/icons";
import { personalInfo } from "@/data/personal";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        {/* Name and Availability */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {personalInfo.name}
            </h1>
            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{personalInfo.title}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" strokeWidth={1.5} />
                {personalInfo.location}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground sm:self-auto">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span>Available for work</span>
          </div>
        </div>

        {/* Bio */}
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {personalInfo.bio}
        </p>

        {/* Actions & Links */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link href="#contact">
            <Button size="xs" className="gap-1.5 text-xs">
              Get in touch
              <ArrowRight className="size-3" strokeWidth={1.5} />
            </Button>
          </Link>

          <a
            href={personalInfo.socials[0].url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Button variant="outline" size="xs" className="gap-1.5 text-xs">
              <GithubIcon className="size-3.5" />
              GitHub
            </Button>
          </a>

          <a
            href={personalInfo.socials[1].url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Button variant="outline" size="xs" className="gap-1.5 text-xs">
              <LinkedinIcon className="size-3.5" />
              LinkedIn
            </Button>
          </a>

          <a
            href={personalInfo.socials[2].url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter profile"
          >
            <Button variant="outline" size="xs" className="gap-1.5 text-xs">
              <TwitterIcon className="size-3.5" />
              Twitter
            </Button>
          </a>
        </div>

        {/* Quick Numbers */}
        <div className="grid grid-cols-3 gap-4 border-t border-border/60 pt-6">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.stats.yearsOfExperience}+
            </span>
            <span className="text-xs text-muted-foreground">Years experience</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.stats.projectsCompleted}
            </span>
            <span className="text-xs text-muted-foreground">Projects built</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.stats.openSourceContributions}
            </span>
            <span className="text-xs text-muted-foreground">OSS contributions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
