"use client";

import * as React from "react";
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
import { buildMailtoHref, contactSchema } from "@/lib/contact-schema";
import { cn } from "cn";

function getChannelIcon(platform: string) {
  switch (platform) {
    case "GitHub":
      return <GithubIcon className="size-4" />;
    case "LinkedIn":
      return <LinkedinIcon className="size-4" />;
    case "Codeforces":
      return <CodeforcesIcon className="size-4" />;
    case "LeetCode":
      return <LeetcodeIcon className="size-4" />;
    default:
      return null;
  }
}

export function Contact() {
  const [copied, setCopied] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [statusMessage, setStatusMessage] = React.useState<{
    type: "success" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setStatusMessage(null);

    const formData = new FormData(e.currentTarget);
    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      setFieldErrors(
        parsed.error.flatten().fieldErrors as Record<string, string[]>
      );
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const mailtoHref = buildMailtoHref(personalInfo.email, parsed.data);

    setIsSubmitting(true);
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(parsed.data),
        });
        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }
        toast.success("Message sent", {
          description: `Thanks ${parsed.data.name}, I will reply to ${parsed.data.email} soon.`,
        });
        setStatusMessage({
          type: "success",
          text: `Thanks ${parsed.data.name}! Your message has been sent.`,
        });
        formRef.current?.reset();
      } else {
        window.location.href = mailtoHref;
        toast.success("Email draft prepared", {
          description: `Opening your mail app addressed to ${personalInfo.email}.`,
        });
        setStatusMessage({
          type: "success",
          text: `Prepared email draft to ${personalInfo.email}.`,
          mailtoHref,
        });
        formRef.current?.reset();
      }
    } catch {
      toast.error("Could not send directly", {
        description: "Use the direct email draft link below.",
      });
      setStatusMessage({
        type: "error",
        text: "Direct form endpoint was unreachable. You can send via your mail client instead.",
        mailtoHref,
      });
    } finally {
      setIsSubmitting(false);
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
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-5 sm:p-6 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-sm text-foreground">
                <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="font-medium">{personalInfo.availability}</span>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Reach out directly via email or send a message using the form. Happy to discuss full-time roles, internships, backend architecture, or ML collaborations.
              </p>

              {/* Email Copy Box */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/35 p-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Mail
                    className="size-4 shrink-0 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <span className="truncate font-mono text-sm text-foreground">
                    {personalInfo.email}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={copyEmail}
                    className="gap-1.5 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-emerald-500" strokeWidth={1.5} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" strokeWidth={1.5} />
                        Copy
                      </>
                    )}
                  </Button>

                  <a
                    href={`mailto:${personalInfo.email}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "gap-1 rounded-md text-xs sm:text-sm"
                    )}
                    aria-label="Send email directly"
                  >
                    Email
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links List */}
            <div className="flex flex-col gap-2.5 border-t border-border/70 pt-5">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                External Profiles
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {personalInfo.socials
                  .filter((s) => s.platform !== "CodeChef")
                  .map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex cursor-pointer items-center justify-between rounded-md border border-border/80 bg-muted/25 px-3 py-2.5 text-sm transition-colors hover:border-foreground/30 hover:bg-muted/50"
                    >
                      <span className="flex items-center gap-2 text-foreground">
                        {getChannelIcon(social.platform)}
                        {social.platform}
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} />
                    </a>
                  ))}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0" strokeWidth={1.5} />
                <span>{personalInfo.location} (UTC+6)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="rounded-lg border border-border bg-card p-5 sm:p-6 lg:col-span-7">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name" className="text-sm font-medium text-foreground">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={!!fieldErrors.name}
                    className="h-10 rounded-md text-sm"
                  />
                  {fieldErrors.name && (
                    <span className="text-xs text-destructive" role="alert">
                      {fieldErrors.name[0]}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={!!fieldErrors.email}
                    className="h-10 rounded-md text-sm"
                  />
                  {fieldErrors.email && (
                    <span className="text-xs text-destructive" role="alert">
                      {fieldErrors.email[0]}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role or project (Ctrl/Cmd + Enter to send)"
                  aria-invalid={!!fieldErrors.message}
                  onKeyDown={handleTextareaKeyDown}
                  className="resize-none rounded-md text-sm"
                />
                {fieldErrors.message && (
                  <span className="text-xs text-destructive" role="alert">
                    {fieldErrors.message[0]}
                  </span>
                )}
              </div>

              {statusMessage && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/40 px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Check
                      className={cn(
                        "size-4 shrink-0",
                        statusMessage.type === "success"
                          ? "text-emerald-500"
                          : "text-destructive"
                      )}
                      strokeWidth={1.5}
                    />
                    <p className="text-sm text-foreground">{statusMessage.text}</p>
                  </div>
                  {statusMessage.mailtoHref && (
                    <a
                      href={statusMessage.mailtoHref}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      Open mail app
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                  Ctrl/Cmd + Enter to submit
                </span>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="default"
                  className="gap-2 rounded-md px-4 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" strokeWidth={1.5} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="size-4" strokeWidth={1.5} />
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
