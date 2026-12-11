"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { useScrollY } from "@/hooks/use-scroll-y";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { AvatarImage } from "@/components/shared/avatar-image";
import { GithubIcon } from "@/components/shared/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Competitive", href: "#competitive", id: "competitive" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const scrollY = useScrollY();
  const scrolled = scrollY > 12;
  const [activeId, setActiveId] = React.useState<string>("");
  const githubSocial = personalInfo.socials.find((s) => s.platform === "GitHub");

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-background transition-colors duration-150 ${
        scrolled ? "border-b border-border" : "border-b border-border/50"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-w-0 cursor-pointer items-center gap-3 text-foreground transition-colors"
        >
          <AvatarImage
            className="size-9 shrink-0 rounded-lg transition-transform duration-150 group-hover:scale-[1.03]"
            sizes="36px"
          />
          <span className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {personalInfo.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {githubSocial && (
            <a
              href={githubSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "hidden gap-1.5 text-sm sm:inline-flex"
              )}
            >
              <GithubIcon className="size-3.5" />
              GitHub
              <ArrowUpRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
            </a>
          )}

          <ThemeToggle />

          {/* Mobile Sheet Drawer */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="Open navigation menu"
                  />
                }
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] p-6">
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground">
                    <AvatarImage className="size-7 shrink-0 rounded-md" sizes="28px" />
                    <span>{personalInfo.name}</span>
                  </SheetTitle>
                </SheetHeader>

                <nav className="mt-6 flex flex-col gap-1.5" aria-label="Mobile navigation">
                  {NAV_ITEMS.map((item) => (
                    <SheetClose
                      key={item.href}
                      nativeButton={false}
                      render={
                        <Link
                          href={item.href}
                          className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        />
                      }
                    >
                      {item.label}
                      <ArrowUpRight className="size-4 opacity-50" strokeWidth={1.5} />
                    </SheetClose>
                  ))}
                </nav>

                {githubSocial && (
                  <div className="mt-auto border-t border-border pt-5">
                    <a
                      href={githubSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "default" }),
                        "w-full justify-center gap-2 text-sm"
                      )}
                    >
                      <GithubIcon className="size-4" />
                      GitHub Profile
                      <ArrowUpRight className="size-4 text-muted-foreground" strokeWidth={1.5} />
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
