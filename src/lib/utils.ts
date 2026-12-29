import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SITE_CONFIG } from "@data/site";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.stratwings.com"
  ).replace(/\/$/, "");
}

/** Case study headline without its leading "Client name:" prefix. */
export function formatHeadline(headline: string, clientName: string): string {
  const escaped = clientName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stripped = headline.replace(new RegExp(`^${escaped}\\s*:\\s*`, "i"), "").trim();
  if (!stripped) return headline;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}
