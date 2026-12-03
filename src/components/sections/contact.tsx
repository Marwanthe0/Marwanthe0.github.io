"use client";

import * as React from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { Check, Copy, Mail, Send, Loader2, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  sendContactMessage,
  type ContactFormState,
} from "@/app/actions/contact";

const initialState: ContactFormState = { status: "idle" };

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
      <div className="flex flex-col gap-6">
        <SectionHeader
          title="Contact"
          description="Open to Software Engineering, ML Engineering, and Backend roles."
        />

        <div className="flex flex-col gap-6">
          {/* Email quick-copy and mailto bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card p-3">
            <div className="flex min-w-0 items-center gap-2">
              <Mail
                className="size-4 shrink-0 text-muted-foreground"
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
                className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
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
                className="inline-flex"
                aria-label="Send email directly"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="gap-1 text-xs"
                >
                  Email
                  <ArrowUpRight className="size-3" strokeWidth={1.5} />
                </Button>
              </a>
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} action={formAction} className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Name */}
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
                  className="h-8 rounded-md text-xs"
                />
                {fieldErrors.name && (
                  <span className="text-[11px] text-destructive" role="alert">
                    {fieldErrors.name[0]}
                  </span>
                )}
              </div>

              {/* Email */}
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
                  className="h-8 rounded-md text-xs"
                />
                {fieldErrors.email && (
                  <span className="text-[11px] text-destructive" role="alert">
                    {fieldErrors.email[0]}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="message" className="text-xs font-medium text-foreground">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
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

            {/* Success banner */}
            {state.status === "success" && (
              <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
                <Check className="size-3.5 shrink-0 text-emerald-500" strokeWidth={1.5} />
                <p className="text-xs text-foreground">{state.message}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              size="xs"
              className="mt-1 gap-1.5 self-start rounded-md text-xs"
            >
              {isPending ? (
                <>
                  <Loader2 className="size-3 animate-spin" strokeWidth={1.5} />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="size-3" strokeWidth={1.5} />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
