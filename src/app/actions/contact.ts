"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

export type ContactFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> };

export async function sendContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, message } = parsed.data;

  // ---------------------------------------------------------------------------
  // Replace this section with your actual email sending logic, e.g.:
  //   - Resend:   await resend.emails.send({ from, to, subject, html })
  //   - Nodemailer
  //   - A webhook to Slack / Discord
  // ---------------------------------------------------------------------------
  console.log("📨 New contact message:", { name, email, message });

  // Simulate network delay (remove in production)
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    status: "success",
    message: `Thanks ${name}! I'll get back to you at ${email} soon.`,
  };
}
