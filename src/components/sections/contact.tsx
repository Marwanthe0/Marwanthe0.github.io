"use client";

import * as React from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  CodeforcesIcon,
  GithubIcon,
  LeetcodeIcon,
  LinkedinIcon,
} from "@/components/shared/icons";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  sendContactMessage,
  type ContactFormState,
} from "@/app/actions/contact";
import { cn } from "cn";

const initialState: ContactFormState = { status: "idle" };

function getChannelIcon(platform: string) {
  switch (platform) {
    case "GitHub":
      return <GithubIcon className="size-3.5" />;
    case "LinkedIn":
      return <LinkedinIcon className="size-3.5" />;
    case "Codeforces":
      return <CodeforcesIcon className="size-3.5" />;
    case "LeetCode":
      return <LeetcodeIcon className="size-3.5" />;
    default:
      return null;
  }
}

export function Contact() {
  const [copied, setCopied] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialState
  );

  React.useEffect(() => {
    if (state.status === "success") {
      toast.success("Message sent", { description: state.message });
      formRef.current?.reset();
    } else if (state.status === "error" && !state.fieldErrors) {
      toast.error("Failed to send", { description: state.message });
    }
  }, [state]);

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

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      (e.key === "Enter" || e.key === "NumpadEnter")
    ) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  const fieldErrors =
    state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <section id="contact" className="w-full py-12 sm:py-16">
      <div className="flex flex-col gap-8">
        <SectionHeader
          index="05"
          title="Contact"
          description="Open to Software Engineering, ML Engineering, and Backend roles."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="flex flex-col justify-between gap-5 rounded-lg border border-border bg-card p-5 sm:p-6 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs text-foreground">
                  <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
                  <span className="font-medium">{personalInfo.availability}</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                Reach out directly via email or send a message using the form. Happy to discuss full-time roles, internships, backend architecture, or ML collaborations.
              </p>

              {/* Email Copy Box */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/35 p-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Mail
                    className="size-3.5 shrink-0 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <span className="truncate font-mono text-xs text-foreground">
                    {personalInfo.email}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={copyEmail}
                    className="gap-1 text-xs text-muted-foreground hover:text-foreground"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3 text-emerald-500" strokeWidth={1.5} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" strokeWidth={1.5} />
                        Copy
                      </>
                    )}
                  </Button>

                  <a
                    href={`mailto:${personalInfo.email}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "xs" }),
                      "gap-1 rounded-md text-xs"
                    )}
                    aria-label="Send email directly"
                  >
                    Email
                    <ArrowUpRight className="size-3" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links List */}
            <div className="flex flex-col gap-2 border-t border-border/70 pt-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                External Profiles
              </span>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {personalInfo.socials
                  .filter((s) => s.platform !== "CodeChef")
                  .map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex cursor-pointer items-center justify-between rounded-md border border-border/80 bg-muted/25 px-3 py-2 text-xs transition-colors hover:border-foreground/30 hover:bg-muted/50"
                    >
                      <span className="flex items-center gap-2 text-foreground">
                        {getChannelIcon(social.platform)}
                        {social.platform}
                      </span>
                      <ArrowUpRight className="size-3 text-muted-foreground" strokeWidth={1.5} />
                    </a>
                  ))}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" strokeWidth={1.5} />
                <span>{personalInfo.location} (UTC+6)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="rounded-lg border border-border bg-card p-5 sm:p-6 lg:col-span-7">
            <form ref={formRef} action={formAction} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name" className="text-xs font-medium text-foreground">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={!!fieldErrors.name}
                    className="h-9 rounded-md text-xs"
                  />
                  {fieldErrors.name && (
                    <span className="text-[11px] text-destructive" role="alert">
                      {fieldErrors.name[0]}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="text-xs font-medium text-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={!!fieldErrors.email}
                    className="h-9 rounded-md text-xs"
                  />
                  {fieldErrors.email && (
                    <span className="text-[11px] text-destructive" role="alert">
                      {fieldErrors.email[0]}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="message" className="text-xs font-medium text-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role or project (Ctrl/Cmd + Enter to send)"
                  aria-invalid={!!fieldErrors.message}
                  onKeyDown={handleTextareaKeyDown}
                  className="resize-none rounded-md text-xs"
                />
                {fieldErrors.message && (
                  <span className="text-[11px] text-destructive" role="alert">
                    {fieldErrors.message[0]}
                  </span>
                )}
              </div>

              {state.status === "success" && (
                <div className="flex items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-2">
                  <Check className="size-3.5 shrink-0 text-emerald-500" strokeWidth={1.5} />
                  <p className="text-xs text-foreground">{state.message}</p>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                  Ctrl/Cmd + Enter to submit
                </span>
                <Button
                  type="submit"
                  disabled={isPending}
                  size="sm"
                  className="gap-1.5 rounded-md px-4 text-xs"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" strokeWidth={1.5} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="size-3.5" strokeWidth={1.5} />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
