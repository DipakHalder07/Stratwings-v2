"use client";

import * as React from "react";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid work or personal email."),
});

export function FooterNewsletter() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = React.useState<string>("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });

      if (response.ok) {
        setStatus("success");
        setMessage("You're on the list! Expect one sharp monthly dispatch with zero fluff.");
        setEmail("");
        trackEvent("newsletter_subscribe", { location: "footer" });
        return;
      }

      // Phase 1 graceful fallback before Phase 6 API route exists
      if (response.status === 404) {
        setStatus("success");
        setMessage("Preview confirmed! Newsletter API route activates in Phase 6.");
        setEmail("");
        return;
      }

      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus("error");
      setMessage(data?.error || "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again in a moment.");
    }
  };

  return (
    <div className="w-full max-w-md">
      <p className="text-sm leading-relaxed text-on-dark-muted">
        One email a month: what worked across hospitality, bridal &amp; nightlife campaigns,
        plus our latest <span className="text-on-dark">Month in a Nutshell</span>.
      </p>

      {status === "success" ? (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-accent/40 bg-accent/10 p-3.5 text-sm text-on-dark"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-4">
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Email address
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="footer-newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "error") {
                  setStatus("idle");
                  setMessage("");
                }
              }}
              placeholder="you@brand.com"
              className="h-11 flex-1 rounded-full border border-line-dark bg-dark-elevated px-4 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#FF7E5B]/60 bg-gradient-to-b from-[#FF5E33] to-[#E93B0D] px-5 font-display text-[13.5px] font-bold tracking-[-0.012em] text-[#0E0E11] shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_12px_28px_-10px_rgba(255,77,28,0.5)] hover:from-[#FF6B42] hover:to-[#F24516] disabled:opacity-60 cursor-pointer"
            >
              <span>{status === "submitting" ? "Joining..." : "Subscribe"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {status === "error" && message ? (
            <p role="alert" className="mt-2 text-xs text-accent">
              {message}
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}

