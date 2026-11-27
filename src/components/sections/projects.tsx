"use client";

import * as React from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { SkeletonProjectCard } from "@/components/shared/skeleton-project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

type FilterTab = "all" | "featured" | "frontend" | "backend";

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);

  const filteredProjects = React.useMemo(() => {
    return projects.filter((project) => {
      if (activeTab === "featured" && !project.featured) return false;
      if (
        activeTab === "frontend" &&
        !project.techStack.some((t) =>
          ["React", "Next.js", "Tailwind CSS", "Storybook", "Radix UI"].some((fe) =>
            t.toLowerCase().includes(fe.toLowerCase())
          )
        )
      ) {
        return false;
      }
      if (
        activeTab === "backend" &&
        !project.techStack.some((t) =>
          ["Go", "PostgreSQL", "Redis", "Rust", "SQLite", "ClickHouse", "Cloudflare"].some(
            (be) => t.toLowerCase().includes(be.toLowerCase())
          )
        )
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(query);
        const matchesDesc = project.description.toLowerCase().includes(query);
        const matchesTech = project.techStack.some((t) =>
          t.toLowerCase().includes(query)
        );
        return matchesTitle || matchesDesc || matchesTech;
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  const triggerLoadingSimulation = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const resetFilters = () => {
    setActiveTab("all");
    setSearchQuery("");
  };

  return (
    <section id="projects" className="w-full border-b border-border/70 py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
          <SectionHeader
            title="Projects"
            description="Selected open source libraries, systems, and client applications."
          />

          <Button
            variant="outline"
            size="xs"
            onClick={triggerLoadingSimulation}
            disabled={isLoading}
            className="self-start text-xs text-muted-foreground hover:text-foreground sm:self-auto"
            title="Simulate loading state"
          >
            {isLoading ? "Loading..." : "Test Skeletons"}
          </Button>
        </div>

        {/* Filter Bar: Tabs & Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/40 p-1">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                activeTab === "all"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab("featured")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                activeTab === "featured"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => setActiveTab("frontend")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                activeTab === "frontend"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Frontend
            </button>
            <button
              onClick={() => setActiveTab("backend")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                activeTab === "backend"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Backend & Tools
            </button>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" strokeWidth={1.5} />
            <Input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-7.5 pl-8 pr-7 text-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Async State 1: Shimmering Skeleton Loader */}
        {isLoading ? (
          <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            <SkeletonProjectCard />
            <SkeletonProjectCard />
          </div>
        ) : filteredProjects.length === 0 ? (
          /* Async State 2: Empty State */
          <EmptyState
            title="No matching projects"
            description={
              searchQuery
                ? `No projects matched "${searchQuery}". Reset filters to see all work.`
                : "No projects in this category."
            }
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        ) : (
          /* Projects List */
          <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between gap-3 p-4 transition-colors hover:bg-muted/40 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-semibold text-foreground hover:underline"
                    >
                      {project.title}
                    </button>
                    <span
                      className={`size-1.5 rounded-full ${
                        project.status === "completed"
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                      title={project.status === "completed" ? "Completed" : "In Progress"}
                    />
                  </div>

                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {project.year}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="View source code"
                      >
                        <GithubIcon className="size-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="View live demo"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Detail Dialog */}
        {selectedProject && (
          <Dialog
            open={!!selectedProject}
            onOpenChange={(open) => {
              if (!open) setSelectedProject(null);
            }}
          >
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <div className="flex items-center justify-between pr-6">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {selectedProject.year}
                  </span>
                  <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                    {selectedProject.status}
                  </span>
                </div>
                <DialogTitle className="text-base font-semibold text-foreground">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
                  {selectedProject.longDescription || selectedProject.description}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase text-muted-foreground">
                  Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <DialogFooter className="mt-4 flex gap-2">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs">
                      <GithubIcon className="size-3.5" />
                      Source Code
                    </Button>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button size="sm" className="w-full gap-1.5 text-xs">
                      Live Preview
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                    </Button>
                  </a>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  );
}
