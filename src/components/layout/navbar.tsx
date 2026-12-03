"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ArrowUpRight, Terminal } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { useScrollY } from "@/hooks/use-scroll-y";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { GithubIcon } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Competitive", href: "#competitive" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const scrollY = useScrollY();
  const scrolled = scrollY > 12;
  const githubSocial = personalInfo.socials.find((s) => s.platform === "GitHub");

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-background transition-colors duration-150 ${
        scrolled ? "border-b border-border" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-colors"
        >
          <span className="flex size-6 items-center justify-center rounded-md border border-border bg-muted/50 text-foreground">
            <Terminal className="size-3.5" strokeWidth={1.5} />
          </span>
          <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
            @{personalInfo.handle}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5">
          {githubSocial && (
            <a
              href={githubSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex"
            >
              <Button variant="outline" size="xs" className="gap-1.5 text-xs">
                <GithubIcon className="size-3" />
                GitHub
                <ArrowUpRight className="size-3 text-muted-foreground" strokeWidth={1.5} />
              </Button>
            </a>
          )}

          <ThemeToggle />

          {/* Mobile Sheet Drawer */}
          <div className="sm:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="Open navigation menu"
                  />
                }
              >
                <Menu className="size-4" strokeWidth={1.5} />
              </SheetTrigger>
              <SheetContent side="right" className="w-[272px] p-6">
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    @{personalInfo.handle}
                  </SheetTitle>
                </SheetHeader>

                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile navigation">
                  {NAV_ITEMS.map((item) => (
                    <SheetClose
                      key={item.href}
                      render={
                        <Link
                          href={item.href}
                          className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        />
                      }
                    >
                      {item.label}
                      <ArrowUpRight className="size-3.5 opacity-50" strokeWidth={1.5} />
                    </SheetClose>
                  ))}
                </nav>

                {githubSocial && (
                  <div className="mt-auto border-t border-border pt-5">
                    <a
                      href={githubSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button variant="outline" size="sm" className="w-full justify-center gap-1.5 text-xs">
                        <GithubIcon className="size-3.5" />
                        GitHub Profile
                        <ArrowUpRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
                      </Button>
                    </a>
                  </div>
                )}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
