import { z } from "zod";

/** Mirrors the backend validation schema in backend/src/schemas/contact.ts */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject (at least 3 characters).")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a little more (at least 10 characters).")
    .max(4000, "Message is too long (4000 characters max)."),
  /** Honeypot — real users never see or fill this field. */
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
