"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat with Stratwings on WhatsApp (+91 89189 26359)"
      className="group fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2 rounded-full border border-ink/10 bg-[#25D366] px-3.5 text-[#082414] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6 sm:h-13 sm:px-4"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span className="hidden text-sm font-bold tracking-tight sm:inline">
        WhatsApp
      </span>
    </a>
  );
}

