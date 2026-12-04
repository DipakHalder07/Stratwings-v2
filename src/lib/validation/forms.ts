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

export const auditSchema = z.object({
  brandTarget: z
    .string()
    .trim()
    .min(3, "Enter your website URL or @instagram handle.")
    .max(200),
  email: z.string().trim().email("Please enter a valid work or personal email."),
  goal: z.string().trim().min(3, "Please select or describe your primary growth goal.").max(200),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  notes: z.string().trim().max(1500).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // Honeypot field
});

export type AuditFormValues = z.infer<typeof auditSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const careersMetaSchema = z.object({
  role: z.string().trim().min(2, "Role is required.").max(120),
  name: z.string().trim().min(2, "Full name is required.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(25).optional().or(z.literal("")),
  location: z.string().trim().max(80).optional().or(z.literal("")),
  portfolioUrl: z.string().trim().max(300).optional().or(z.literal("")),
  note: z.string().trim().max(2500).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // Honeypot
});

