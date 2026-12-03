"use client";

import * as React from "react";
import { ArrowUp, Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  CodeforcesIcon,
  LeetcodeIcon,
} from "@/components/shared/icons";
import { personalInfo } from "@/data/personal";
import { Button } from "@/components/ui/button";

const CURRENT_YEAR = 2026;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "github":
        return <GithubIcon className="size-3.5" />;
      case "linkedin":
        return <LinkedinIcon className="size-3.5" />;
      case "codeforces":
        return <CodeforcesIcon className="size-3.5" />;
      case "leetcode":
        return <LeetcodeIcon className="size-3.5" />;
      default:
        return null;
    }
  };

  return (
    <footer className="w-full border-t border-border/80 py-8 text-xs text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-muted-foreground">
          {personalInfo.name}{" "}
          <span className="tabular-nums">© {CURRENT_YEAR}</span>
        </p>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {personalInfo.socials
              .filter((s) => s.platform !== "CodeChef")
              .map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={social.label}
                  title={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Send email"
              title="Email"
            >
              <Mail className="size-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="h-3.5 w-px bg-border" />

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={scrollToTop}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="size-3.5" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </footer>
  );
}
