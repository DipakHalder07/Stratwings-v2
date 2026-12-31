import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone or WhatsApp number.").max(25),
  company: z.string().trim().min(1, "Please enter your brand or company name.").max(120),
  industry: z.string().trim().min(1, "Please select an industry."),
  service: z.string().trim().min(1, "Please select a primary service."),
  budget: z.string().trim().min(1, "Please select an approximate budget."),
  message: z.string().trim().min(10, "Please share a few lines about your goals.").max(3000),
  website: z.string().max(0).optional(), // Honeypot field (must stay empty)
});

export type ContactFormValues = z.infer<typeof contactSchema>;

const safeOptionalHttpUrl = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Portfolio link must start with https:// or http://." }
  )
  .optional()
  .or(z.literal(""));

export const careersMetaSchema = z.object({
  role: z.string().trim().min(2, "Role is required.").max(120),
  name: z.string().trim().min(2, "Full name is required.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  location: z.string().trim().max(80).optional().or(z.literal("")),
  portfolioUrl: safeOptionalHttpUrl,
  note: z.string().trim().max(2500).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // Honeypot
});

