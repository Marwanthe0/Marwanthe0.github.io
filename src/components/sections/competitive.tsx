import * as React from "react";
import { ArrowUpRight, BarChart3, Trophy } from "lucide-react";
import { competitivePlatforms, iupcContests } from "@/data/competitive";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

const PLATFORM_BREAKDOWN = [
  { label: "Codeforces (2 accounts)", count: "1,800+", pct: 54 },
  { label: "VJudge", count: "650+", pct: 20 },
  { label: "CodeChef", count: "350+", pct: 10 },
  { label: "GeeksforGeeks", count: "220+", pct: 7 },
  { label: "LeetCode", count: "200+", pct: 6 },
  { label: "CSES", count: "100+", pct: 3 },
];

export function Competitive() {
  return (
    <section
      id="competitive"
      className="w-full border-b border-border/80 py-12 sm:py-16"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <SectionHeader
            index="03"
            title="Competitive Programming"
            description="Algorithmic problem solving across 7 online judges and national IUPC contests."
          />

          <Badge
            variant="secondary"
            className="self-start rounded-md px-3 py-1 font-mono text-sm tabular-nums sm:self-auto"
          >
            {personalInfo.metrics.problemsSolved} Total Solved
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Judge Profiles Table (Desktop) / Stacked Cards (Mobile) */}
          <div className="lg:col-span-7">
            {/* Desktop Table */}
            <div className="hidden h-full overflow-hidden rounded-lg border border-border bg-card sm:block">
              <div className="flex items-center justify-between border-b border-border bg-muted/35 px-4 py-3.5">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Online Judge Profiles
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {competitivePlatforms.length} accounts
                </span>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/20 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Platform</th>
                    <th className="px-4 py-3 font-medium">Handle</th>
                    <th className="px-4 py-3 font-medium">Max Rating</th>
                    <th className="px-4 py-3 font-medium">Solved</th>
                    <th className="px-4 py-3 text-right font-medium">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {competitivePlatforms.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-muted/25"
                    >
                      <td className="px-4 py-3.5 font-medium text-foreground">
                        {row.platform}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-muted-foreground">
                        {row.handle}
                      </td>
                      <td className="px-4 py-3.5 font-mono tabular-nums text-foreground">
                        <span>{row.maxRating}</span>
                        {row.note && (
                          <span className="ml-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                            ({row.note})
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono tabular-nums text-foreground">
                        {row.solved}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <a
                          href={row.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs sm:text-sm text-muted-foreground transition-colors hover:text-foreground"
                          aria-label={`${row.platform} profile for ${row.handle}`}
                        >
                          View
                          <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards (375px safe) */}
            <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card sm:hidden">
              {competitivePlatforms.map((row) => (
                <div key={row.id} className="flex flex-col gap-2.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-medium text-foreground">
                        {row.platform}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground">
                        @{row.handle}
                      </span>
                    </div>
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-sm text-muted-foreground hover:text-foreground"
                      aria-label={`${row.platform} profile for ${row.handle}`}
                    >
                      View
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        Max Rating
                      </span>
                      <span className="font-mono text-sm tabular-nums text-foreground">
                        {row.maxRating}
                        {row.note ? ` (${row.note})` : ""}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        Solved
                      </span>
                      <span className="font-mono text-sm tabular-nums text-foreground">
                        {row.solved}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Distribution Bars, IUPC Contests & Quote */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Problem Distribution Card */}
            <div className="flex flex-col gap-3.5 rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <BarChart3 className="size-4" strokeWidth={1.5} />
                  <span>Volume Distribution</span>
                </div>
                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                  {personalInfo.metrics.problemsSolved}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {PLATFORM_BREAKDOWN.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-mono tabular-nums text-foreground">
                        {item.count}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500/80"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* IUPC Contests Card */}
            <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <Trophy className="size-4" strokeWidth={1.5} />
                  <span>IUPC Standings</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  Team: JUST BitWarriors
                </span>
              </div>

              <div className="flex flex-col divide-y divide-border">
                {iupcContests.map((contest) => (
                  <div
                    key={contest.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {contest.contest}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {contest.year}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className="rounded-md px-2.5 py-0.5 font-mono text-xs tabular-nums sm:text-sm"
                    >
                      {contest.rank}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Note */}
            <blockquote className="rounded-lg border border-border bg-muted/25 p-4 text-sm italic leading-relaxed text-muted-foreground">
              {personalInfo.quote}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
