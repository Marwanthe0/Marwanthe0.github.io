"use client";

import * as React from "react";
import {
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  Search,
  Star,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/shared/icons";
import { projects } from "@/data/projects";
import type { GitHubRepoItem, Project } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { EmptyState } from "@/components/shared/empty-state";
import { SkeletonProjectCard } from "@/components/shared/skeleton-project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

type FilterTab =
  | "all"
  | "featured"
  | "fullstack"
  | "ml"
  | "systems"
  | "github";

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

  const formatRepoDate = (isoDate: string) => {
    return isoDate.slice(0, 10);
  };

  return (
    <section
      id="projects"
      className="w-full border-b border-border/70 py-12 sm:py-16"
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <SectionHeader
            title="Projects"
            description="Production applications, machine learning services, and open-source repositories."
          />

          {activeTab === "github" && (
            <Button
              variant="outline"
              size="xs"
              onClick={() => void fetchGitHubRepos()}
              disabled={reposStatus === "loading"}
              className="gap-1.5 self-start text-xs sm:self-auto"
            >
              <RefreshCw
                className={`size-3 ${
                  reposStatus === "loading" ? "animate-spin" : ""
                }`}
                strokeWidth={1.5}
              />
              Refresh
            </Button>
          )}
        </div>

        {/* Filter Bar: Tabs & Search */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-lg border border-border bg-muted/40 p-1 sm:w-fit">
                <TabsTrigger value="all" className="rounded-md px-2.5 py-1 text-xs">
                  All ({projects.length})
                </TabsTrigger>
                <TabsTrigger value="featured" className="rounded-md px-2.5 py-1 text-xs">
                  Featured
                </TabsTrigger>
                <TabsTrigger value="fullstack" className="rounded-md px-2.5 py-1 text-xs">
                  Full-Stack
                </TabsTrigger>
                <TabsTrigger value="ml" className="rounded-md px-2.5 py-1 text-xs">
                  ML & Edge
                </TabsTrigger>
                <TabsTrigger value="systems" className="rounded-md px-2.5 py-1 text-xs">
                  Systems
                </TabsTrigger>
                <TabsTrigger value="github" className="rounded-md px-2.5 py-1 text-xs">
                  Live GitHub
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.5}
              />
              <Input
                type="text"
                placeholder="Search projects or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
                className="h-8 rounded-md pl-8 pr-7 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="size-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live GitHub View */}
        {activeTab === "github" ? (
          reposStatus === "loading" ? (
            <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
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
            <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
              {filteredRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex flex-col justify-between gap-2.5 p-4 transition-colors hover:bg-muted/30 sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:underline"
                      >
                        {repo.name}
                        <ArrowUpRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
                      </a>
                      {repo.fork && (
                        <Badge
                          variant="outline"
                          className="rounded-md font-mono text-[10px] font-normal text-muted-foreground"
                        >
                          Fork
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="size-3" strokeWidth={1.5} />
                          {repo.stargazers_count}
                        </span>
                      )}
                      <span>Updated {formatRepoDate(repo.updated_at)}</span>
                    </div>
                  </div>

                  {repo.description && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {repo.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.language && (
                        <span className="rounded-md border border-border bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-foreground">
                          {repo.language}
                        </span>
                      )}
                      {repo.topics.slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-border/80 bg-muted/20 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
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
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
                      >
                        Demo
                        <ArrowUpRight className="size-3" strokeWidth={1.5} />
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
          /* Curated Projects List */
          <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between gap-3 p-4 transition-colors hover:bg-muted/30 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left text-sm font-semibold text-foreground hover:underline"
                    >
                      {project.title}
                    </button>
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${
                        project.status === "completed"
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                      title={
                        project.status === "completed" ? "Completed" : "Active"
                      }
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
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      Details
                    </Button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                      aria-label={`View ${project.title} source code`}
                    >
                      <GithubIcon className="size-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label={`Open ${project.title} live demo`}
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
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
              <DialogHeader>
                <div className="flex items-center justify-between pr-6">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {selectedProject.year}
                  </span>
                  <Badge
                    variant="outline"
                    className="rounded-md font-mono text-[10px] uppercase"
                  >
                    {selectedProject.status}
                  </Badge>
                </div>
                <DialogTitle className="text-base font-semibold text-foreground">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
                  {selectedProject.longDescription}
                </DialogDescription>
              </DialogHeader>

              {selectedProject.highlights.length > 0 && (
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Architecture & Highlights
                  </span>
                  <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-muted-foreground">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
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

              <DialogFooter className="mt-2 flex gap-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-1.5 text-xs"
                  >
                    <GithubIcon className="size-3.5" />
                    Source Code
                  </Button>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button size="sm" className="w-full gap-1.5 text-xs">
                      Live Demo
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
