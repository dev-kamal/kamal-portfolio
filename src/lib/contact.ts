import { z } from "zod";

import type { ContactSubmission } from "@/types/contact";

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required.")
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Keep the name under 80 characters."),
  email: z
    .string()
    .min(1, "Email is required.")
    .trim()
    .email("Enter a valid email address."),
  message: z
    .string()
    .min(1, "Message is required.")
    .trim()
    .min(20, "Tell me a bit more about the project.")
    .max(2000, "Keep the message under 2000 characters."),
});

export function sanitizeContactSubmission(input: ContactSubmission) {
  return {
    email: input.email.trim().toLowerCase(),
    message: input.message.trim(),
    name: input.name.trim(),
  };
}
