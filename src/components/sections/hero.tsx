"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  Terminal,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  CodeforcesIcon,
  LeetcodeIcon,
} from "@/components/shared/icons";
import { AvatarImage } from "@/components/shared/avatar-image";
import { personalInfo } from "@/data/personal";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export function Hero() {
  const [copied, setCopied] = React.useState(false);

  const github = personalInfo.socials.find((s) => s.platform === "GitHub");
  const linkedin = personalInfo.socials.find((s) => s.platform === "LinkedIn");
  const codeforces = personalInfo.socials.find((s) => s.platform === "Codeforces");
  const leetcode = personalInfo.socials.find((s) => s.platform === "LeetCode");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy email");
    }
  };

  return (
    <section className="relative w-full border-b border-border/80 py-10 sm:py-14 lg:py-16">
      <div className="bg-architectural-grid pointer-events-none absolute inset-x-0 top-0 h-full opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />

      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left Column: Headline, Bio & Actions */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            <span>{personalInfo.availability}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {personalInfo.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="size-3.5 shrink-0" strokeWidth={1.5} />
                {personalInfo.role}
              </span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 shrink-0" strokeWidth={1.5} />
                {personalInfo.location}
              </span>
            </div>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {personalInfo.bio}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="#contact"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "gap-1.5 rounded-md px-3.5 text-xs"
              )}
            >
              Get in touch
              <ArrowRight className="size-3.5" strokeWidth={1.5} />
            </Link>

            <Link
              href="#projects"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "rounded-md px-3.5 text-xs"
              )}
            >
              Explore projects
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={copyEmail}
              className="gap-1.5 rounded-md px-2.5 font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" strokeWidth={1.5} />
                  Copied email
                </>
              ) : (
                <>
                  <Copy className="size-3.5" strokeWidth={1.5} />
                  {personalInfo.email}
                </>
              )}
            </Button>
          </div>

          {/* Profile Links */}
          <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Profiles:
            </span>
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xs" }),
                  "gap-1.5 rounded-md text-xs"
                )}
              >
                <GithubIcon className="size-3.5" />
                GitHub
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xs" }),
                  "gap-1.5 rounded-md text-xs"
                )}
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
              </a>
            )}
            {codeforces && (
              <a
                href={codeforces.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xs" }),
                  "gap-1.5 rounded-md text-xs"
                )}
              >
                <CodeforcesIcon className="size-3.5" />
                Codeforces
              </a>
            )}
            {leetcode && (
              <a
                href={leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xs" }),
                  "gap-1.5 rounded-md text-xs"
                )}
              >
                <LeetcodeIcon className="size-3.5" />
                LeetCode
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Engineer Profile Bento Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-xs">
            {/* Top Header Strip */}
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <Terminal className="size-3.5 text-emerald-500" strokeWidth={1.5} />
                <span>marwanthe0 / profile</span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                JUST · CSE
              </span>
            </div>

            {/* Identity Row */}
            <div className="flex items-center gap-4 border-b border-border p-4 sm:p-5">
              <AvatarImage className="size-14 sm:size-16" sizes="64px" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">
                  {personalInfo.name}
                </p>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  @{personalInfo.handle}
                </p>
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {personalInfo.university}
                </p>
              </div>
            </div>

            {/* 2x2 Benchmark Matrix */}
            <div className="grid grid-cols-2 divide-x divide-y divide-border">
              <div className="flex flex-col gap-1 p-4">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {personalInfo.metrics.problemsSolved}
                </span>
                <span className="text-xs text-muted-foreground">
                  CP problems solved
                </span>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {personalInfo.metrics.leetcodePeak}
                </span>
                <span className="text-xs text-muted-foreground">
                  LeetCode ({personalInfo.metrics.leetcodePercentile})
                </span>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {personalInfo.metrics.codeforcesPeak}
                </span>
                <span className="text-xs text-muted-foreground">
                  Codeforces peak rating
                </span>
              </div>
              <div className="flex flex-col gap-1 p-4">
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {personalInfo.cgpa}
                </span>
                <span className="text-xs text-muted-foreground">
                  B.Sc. CSE CGPA
                </span>
              </div>
            </div>

            {/* Card Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/25 px-4 py-3 text-xs">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Primary Stack
              </span>
              <span className="font-mono text-xs text-foreground">
                ASP.NET Core · FastAPI · PyTorch · C++
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
