import * as React from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { competitivePlatforms, iupcContests } from "@/data/competitive";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

export function Competitive() {
  return (
    <section
      id="competitive"
      className="w-full border-b border-border/70 py-12 sm:py-16"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <SectionHeader
            title="Competitive Programming"
            description="Algorithmic problem solving across online judges and inter-university contests."
          />

          <Badge
            variant="secondary"
            className="self-start rounded-md font-mono text-xs tabular-nums sm:self-auto"
          >
            {personalInfo.metrics.problemsSolved} Total Solved
          </Badge>
        </div>

        {/* Desktop Table View */}
        <div className="hidden overflow-hidden rounded-lg border border-border bg-card sm:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Platform</th>
                <th className="px-4 py-2.5 font-medium">Handle</th>
                <th className="px-4 py-2.5 font-medium">Max Rating</th>
                <th className="px-4 py-2.5 font-medium">Solved</th>
                <th className="px-4 py-2.5 text-right font-medium">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {competitivePlatforms.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-muted/30"
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {row.platform}
                  </td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">
                    {row.handle}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-foreground">
                    <span>{row.maxRating}</span>
                    {row.note && (
                      <span className="ml-1.5 text-[11px] text-muted-foreground">
                        ({row.note})
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-foreground">
                    {row.solved}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={`${row.platform} profile for ${row.handle}`}
                    >
                      View
                      <ArrowUpRight className="size-3" strokeWidth={1.5} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (375px safe, zero horizontal scroll) */}
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card sm:hidden">
          {competitivePlatforms.map((row) => (
            <div key={row.id} className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">
                    {row.platform}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    @{row.handle}
                  </span>
                </div>
                <a
                  href={row.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
                  aria-label={`${row.platform} profile for ${row.handle}`}
                >
                  View
                  <ArrowUpRight className="size-3" strokeWidth={1.5} />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Max Rating
                  </span>
                  <span className="font-mono text-xs tabular-nums text-foreground">
                    {row.maxRating}
                    {row.note ? ` (${row.note})` : ""}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Solved
                  </span>
                  <span className="font-mono text-xs tabular-nums text-foreground">
                    {row.solved}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* IUPC Contests */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <Trophy className="size-3.5" strokeWidth={1.5} />
              <span>IUPC Standings</span>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Team: JUST BitWarriors
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {iupcContests.map((contest) => (
              <div
                key={contest.id}
                className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-card p-3.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-foreground">
                    {contest.contest}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {contest.year}
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                  Rank {contest.rank}
                </span>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="border-l-2 border-border pl-3.5 text-xs italic leading-relaxed text-muted-foreground">
          {personalInfo.quote}
        </blockquote>
      </div>
    </section>
  );
}
