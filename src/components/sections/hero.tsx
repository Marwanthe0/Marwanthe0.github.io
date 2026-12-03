import * as React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, GraduationCap } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  CodeforcesIcon,
  LeetcodeIcon,
} from "@/components/shared/icons";
import { personalInfo } from "@/data/personal";
import { Button } from "@/components/ui/button";

export function Hero() {
  const github = personalInfo.socials.find((s) => s.platform === "GitHub");
  const linkedin = personalInfo.socials.find((s) => s.platform === "LinkedIn");
  const codeforces = personalInfo.socials.find((s) => s.platform === "Codeforces");
  const leetcode = personalInfo.socials.find((s) => s.platform === "LeetCode");

  return (
    <section className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        {/* Name and Availability */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {personalInfo.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="size-3.5 shrink-0" strokeWidth={1.5} />
                {personalInfo.role}
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3 shrink-0" strokeWidth={1.5} />
                {personalInfo.location}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            <span>{personalInfo.availability}</span>
          </div>
        </div>

        {/* Bio */}
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {personalInfo.bio}
        </p>

        {/* Actions & Coding Profiles */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <Link href="#contact">
            <Button size="xs" className="gap-1.5 text-xs">
              Get in touch
              <ArrowRight className="size-3" strokeWidth={1.5} />
            </Button>
          </Link>

          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Button variant="outline" size="xs" className="gap-1.5 text-xs">
                <GithubIcon className="size-3.5" />
                GitHub
              </Button>
            </a>
          )}

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Button variant="outline" size="xs" className="gap-1.5 text-xs">
                <LinkedinIcon className="size-3.5" />
                LinkedIn
              </Button>
            </a>
          )}

          {codeforces && (
            <a
              href={codeforces.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Codeforces profile"
            >
              <Button variant="outline" size="xs" className="gap-1.5 text-xs">
                <CodeforcesIcon className="size-3.5" />
                Codeforces
              </Button>
            </a>
          )}

          {leetcode && (
            <a
              href={leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
            >
              <Button variant="outline" size="xs" className="gap-1.5 text-xs">
                <LeetcodeIcon className="size-3.5" />
                LeetCode
              </Button>
            </a>
          )}
        </div>

        {/* Benchmark Numbers */}
        <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-6 sm:grid-cols-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.metrics.problemsSolved}
            </span>
            <span className="text-xs text-muted-foreground">CP problems solved</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.metrics.leetcodePeak}
            </span>
            <span className="text-xs text-muted-foreground">
              LeetCode ({personalInfo.metrics.leetcodePercentile})
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.metrics.codeforcesPeak}
            </span>
            <span className="text-xs text-muted-foreground">Codeforces max</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {personalInfo.cgpa}
            </span>
            <span className="text-xs text-muted-foreground">B.Sc. CSE CGPA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
