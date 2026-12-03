"use client";

import * as React from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  RefreshCw,
  Search,
  Star,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { projects } from "@/data/projects";
import type { GitHubRepoItem, Project, ProjectCategory } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { SkeletonProjectCard } from "@/components/shared/skeleton-project-card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { cn } from "cn";

type FilterTab =
  | "all"
  | "featured"
  | "fullstack"
  | "ml"
  | "systems"
  | "github";

const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  fullstack: "Full-Stack",
  ml: "ML & Edge AI",
  systems: "Systems & DSA",
  frontend: "Browser Extension",
};

const GITHUB_REPOS_URL =
  "https://api.github.com/users/Marwanthe0/repos?sort=updated&per_page=30";

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null
  );

  // Live GitHub repository state
  const [repos, setRepos] = React.useState<GitHubRepoItem[]>([]);
  const [reposStatus, setReposStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [reposError, setReposError] = React.useState<string | null>(null);

  const fetchGitHubRepos = React.useCallback(async () => {
    setReposStatus("loading");
    setReposError(null);
    try {
      const res = await fetch(GITHUB_REPOS_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) {
        throw new Error(
          res.status === 403
            ? "GitHub API rate limit exceeded. Please retry shortly."
            : `GitHub API returned status ${res.status}.`
        );
      }
      const data: GitHubRepoItem[] = await res.json();
      setRepos(data.filter((repo) => repo.name !== "Marwanthe0"));
      setReposStatus("success");
    } catch (err) {
      setReposStatus("error");
      setReposError(
        err instanceof Error
          ? err.message
          : "Unable to load GitHub repositories."
      );
    }
  }, []);

  const handleTabChange = (value: string) => {
    const nextTab = value as FilterTab;
    setActiveTab(nextTab);
    if (nextTab === "github" && reposStatus === "idle") {
      void fetchGitHubRepos();
    }
  };

  const filteredProjects = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeTab === "featured" && !project.featured) return false;
      if (activeTab === "fullstack" && project.category !== "fullstack")
        return false;
      if (activeTab === "ml" && project.category !== "ml") return false;
      if (
        activeTab === "systems" &&
        project.category !== "systems" &&
        project.category !== "frontend"
      ) {
        return false;
      }

      if (query) {
        return (
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.techStack.some((t) => t.toLowerCase().includes(query))
        );
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  const filteredRepos = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return repos;
    return repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(query) ||
        (repo.description ?? "").toLowerCase().includes(query) ||
        (repo.language ?? "").toLowerCase().includes(query) ||
        repo.topics.some((topic) => topic.toLowerCase().includes(query))
    );
  }, [repos, searchQuery]);

  const resetFilters = () => {
    setActiveTab("all");
    setSearchQuery("");
  };

  return (
    <section
      id="projects"
      className="w-full border-b border-border/80 py-12 sm:py-16"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <SectionHeader
            index="02"
            title="Projects"
            description="Selected full-stack systems, machine learning applications, and open-source work."
          />

          {activeTab === "github" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void fetchGitHubRepos()}
              disabled={reposStatus === "loading"}
              className="gap-1.5 self-start text-sm sm:self-auto"
            >
              <RefreshCw
                className={`size-3.5 ${
                  reposStatus === "loading" ? "animate-spin" : ""
                }`}
                strokeWidth={1.5}
              />
              Refresh
            </Button>
          )}
        </div>

        {/* Filter Bar: Tabs & Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-lg border border-border bg-muted/40 p-1 lg:w-fit">
              <TabsTrigger value="all" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                All ({projects.length})
              </TabsTrigger>
              <TabsTrigger value="featured" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                Featured
              </TabsTrigger>
              <TabsTrigger value="fullstack" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                Full-Stack
              </TabsTrigger>
              <TabsTrigger value="ml" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                ML & Edge
              </TabsTrigger>
              <TabsTrigger value="systems" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                Systems
              </TabsTrigger>
              <TabsTrigger value="github" className="rounded-md px-3 py-1.5 text-xs sm:text-sm">
                Live GitHub
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.5}
            />
            <Input
              type="text"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
              className="h-9 rounded-md pl-9 pr-8 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Live GitHub View */}
        {activeTab === "github" ? (
          reposStatus === "loading" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SkeletonProjectCard />
              <SkeletonProjectCard />
              <SkeletonProjectCard />
              <SkeletonProjectCard />
            </div>
          ) : reposStatus === "error" ? (
            <EmptyState
              icon={AlertCircle}
              title="Could not sync GitHub repositories"
              description={reposError ?? "Unexpected network error occurred."}
              actionLabel="Retry sync"
              onAction={() => void fetchGitHubRepos()}
            />
          ) : filteredRepos.length === 0 ? (
            <EmptyState
              title="No repositories matched"
              description={
                searchQuery
                  ? `No repositories matched "${searchQuery}". Reset search to view all repositories.`
                  : "No repositories found."
              }
              actionLabel="Clear search"
              onAction={() => setSearchQuery("")}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/25"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex cursor-pointer items-center gap-1.5 text-base font-semibold text-foreground hover:underline"
                        >
                          {repo.name}
                          <ArrowUpRight className="size-4 text-muted-foreground" strokeWidth={1.5} />
                        </a>
                        {repo.fork && (
                          <Badge
                            variant="outline"
                            className="rounded-md font-mono text-xs font-normal text-muted-foreground"
                          >
                            Fork
                          </Badge>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                        {repo.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="size-3.5" strokeWidth={1.5} />
                            {repo.stargazers_count}
                          </span>
                        )}
                        <span>{repo.updated_at.slice(0, 10)}</span>
                      </div>
                    </div>

                    {repo.description ? (
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {repo.description}
                      </p>
                    ) : (
                      <p className="text-sm italic text-muted-foreground/70">
                        Repository source and documentation on GitHub.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.language && (
                        <span className="rounded-md border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-xs text-foreground">
                          {repo.language}
                        </span>
                      )}
                      {repo.topics.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-border/70 bg-muted/25 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
                      >
                        Demo
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )
        ) : filteredProjects.length === 0 ? (
          /* Curated Projects Empty State */
          <EmptyState
            title="No matching projects"
            description={
              searchQuery
                ? `No projects matched "${searchQuery}". Reset filters to view all work.`
                : "No projects in this category."
            }
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        ) : (
          /* Curated 2-Column Bento Project Grid */
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6"
              >
                <div className="flex flex-col gap-3">
                  {/* Top Metadata Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="secondary"
                      className="rounded-md px-2.5 py-0.5 font-mono text-xs font-normal"
                    >
                      {CATEGORY_LABEL[project.category]}
                    </Badge>

                    <div className="flex items-center gap-2">
                      <span
                        className={`size-2 shrink-0 rounded-full ${
                          project.status === "completed"
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                        title={
                          project.status === "completed" ? "Completed" : "Active"
                        }
                      />
                      <span className="font-mono text-xs tabular-nums text-muted-foreground sm:text-sm">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-fit cursor-pointer text-left text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                    >
                      {project.title}
                    </button>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                  </div>

                  {/* Architecture Highlights Preview */}
                  {project.highlights.length > 0 && (
                    <ul className="flex flex-col gap-1.5 border-l border-border pl-3 text-sm text-muted-foreground">
                      {project.highlights.slice(0, 2).map((point, idx) => (
                        <li key={idx} className="line-clamp-1">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col gap-3.5">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-muted/40 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="rounded-md border border-border/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="-ml-2 gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                    >
                      Details
                      <ArrowRight className="size-3.5" strokeWidth={1.5} />
                    </Button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "gap-1.5 rounded-md text-xs sm:text-sm"
                        )}
                        aria-label={`View ${project.title} source code`}
                      >
                        <GithubIcon className="size-3.5" />
                        Code
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "default", size: "sm" }),
                            "gap-1 rounded-md text-xs sm:text-sm"
                          )}
                          aria-label={`Open ${project.title} live demo`}
                        >
                          Live
                          <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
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
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
              <DialogHeader>
                <div className="flex items-center justify-between pr-6">
                  <Badge
                    variant="secondary"
                    className="rounded-md font-mono text-xs font-normal"
                  >
                    {CATEGORY_LABEL[selectedProject.category]}
                  </Badge>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {selectedProject.year} · {selectedProject.status}
                  </span>
                </div>
                <DialogTitle className="pt-1 text-lg font-semibold text-foreground">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.longDescription}
                </DialogDescription>
              </DialogHeader>

              {selectedProject.highlights.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Architecture & Highlights
                  </span>
                  <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <DialogFooter className="mt-2 flex gap-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "w-full gap-1.5 text-sm sm:w-auto"
                  )}
                >
                  <GithubIcon className="size-4" />
                  Source Code
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "default", size: "default" }),
                      "w-full gap-1.5 text-sm sm:w-auto"
                    )}
                  >
                    Live Demo
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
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
