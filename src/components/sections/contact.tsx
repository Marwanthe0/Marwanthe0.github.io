"use client";

import * as React from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { Check, Copy, Mail, Send, Loader2 } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

  // Show toast on status change
  React.useEffect(() => {
    if (state.status === "success") {
      toast.success("Message sent!", { description: state.message });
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

  const fieldErrors =
    state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <section id="contact" className="w-full py-12 sm:py-16">
      <div className="flex flex-col gap-6">
        <SectionHeader
          title="Contact"
          description="Get in touch for contract work, full-time roles, or technical collaboration."
        />

        <div className="flex flex-col gap-6">
          {/* Email copy bar */}
          <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
            <div className="flex items-center gap-2 overflow-hidden">
              <Mail className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <span className="truncate font-mono text-xs text-foreground">
                {personalInfo.email}
              </span>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={copyEmail}
              className="shrink-0 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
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
          </div>

          {/* Form */}
          <form ref={formRef} action={formAction} className="flex flex-col gap-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-xs font-medium text-foreground">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={!!fieldErrors.name}
                  className="h-8 text-xs"
                />
                {fieldErrors.name && (
                  <span className="text-[11px] text-destructive" role="alert">
                    {fieldErrors.name[0]}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  aria-invalid={!!fieldErrors.email}
                  className="h-8 text-xs"
                />
                {fieldErrors.email && (
                  <span className="text-[11px] text-destructive" role="alert">
                    {fieldErrors.email[0]}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="text-xs font-medium text-foreground">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                placeholder="What are you working on?"
                aria-invalid={!!fieldErrors.message}
                className="resize-none text-xs"
              />
              {fieldErrors.message && (
                <span className="text-[11px] text-destructive" role="alert">
                  {fieldErrors.message[0]}
                </span>
              )}
            </div>

            {/* Success banner */}
            {state.status === "success" && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 dark:border-emerald-900 dark:bg-emerald-950/40">
                <Check className="size-3.5 shrink-0 text-emerald-600" strokeWidth={1.5} />
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  {state.message}
                </p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              size="xs"
              className="mt-1 gap-1.5 self-start text-xs"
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
