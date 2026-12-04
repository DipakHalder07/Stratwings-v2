"use client";

import * as React from "react";
import { ArrowRight, Calculator, Check, CheckCircle2 } from "lucide-react";
import type { CalculatorServiceOption } from "@data/pricing";
import type { ServiceSlug } from "@/types/common";
import { Badge } from "@/components/ui/badge";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface QuoteCalculatorProps {
  options: CalculatorServiceOption[];
}

type ScopeMultiplier = {
  id: "lean" | "growth" | "aggressive";
  label: string;
  caption: string;
  factor: number;
};

const SCOPE_MULTIPLIERS: ScopeMultiplier[] = [
  { id: "lean", label: "Focused", caption: "1 city · standard cadence", factor: 1 },
  { id: "growth", label: "Growth", caption: "High-velocity shoots + ads", factor: 1.25 },
  { id: "aggressive", label: "Flagship", caption: "Multi-location / rapid scale", factor: 1.55 },
];

function formatInr(amount: number): string {
  return `₹${Math.round(amount / 1000) * 1000}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function QuoteCalculator({ options }: QuoteCalculatorProps) {
  const [selectedSlugs, setSelectedSlugs] = React.useState<ServiceSlug[]>([
    "social-media-marketing",
    "paid-ads-ppc",
  ]);
  const [scopeId, setScopeId] = React.useState<ScopeMultiplier["id"]>("growth");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = React.useState("");

  const toggleService = (slug: ServiceSlug) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const multiplier =
    SCOPE_MULTIPLIERS.find((m) => m.id === scopeId)?.factor ?? 1;

  const totals = React.useMemo(() => {
    let monthlyMin = 0;
    let monthlyMax = 0;
    let oneTimeMin = 0;
    let oneTimeMax = 0;

    options.forEach((opt) => {
      if (!selectedSlugs.includes(opt.slug)) return;
      if (opt.billingType === "monthly") {
        monthlyMin += opt.minInr * multiplier;
        monthlyMax += opt.maxInr * multiplier;
      } else {
        oneTimeMin += opt.minInr * multiplier;
        oneTimeMax += opt.maxInr * multiplier;
      }
    });

    return { monthlyMin, monthlyMax, oneTimeMin, oneTimeMax };
  }, [options, selectedSlugs, multiplier]);

  const handleLeadSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedSlugs.length === 0) {
      setStatus("error");
      setFeedback("Please select at least one service to estimate.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setFeedback("Please enter your name and work email.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const selectedNames = options
      .filter((o) => selectedSlugs.includes(o.slug))
      .map((o) => o.label)
      .join(", ");

    const estimateSummary = [
      totals.monthlyMax > 0
        ? `Monthly retainer est: ${formatInr(totals.monthlyMin)} – ${formatInr(totals.monthlyMax)}/mo`
        : null,
      totals.oneTimeMax > 0
        ? `One-time project est: ${formatInr(totals.oneTimeMin)} – ${formatInr(totals.oneTimeMax)}`
        : null,
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || "Not provided",
          company: company.trim() || "Quote Calculator Lead",
          industry: "local-business",
          service: selectedSlugs[0] ?? "social-media-marketing",
          budget: estimateSummary || "Custom Estimate",
          message: `Quote Calculator Submission (${scopeId} pace)\nSelected services: ${selectedNames}\n${estimateSummary}`,
          website: "", // honeypot
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFeedback(
          "Estimate sent! Our strategy team will email a refined scope & shoot schedule within 24 hours."
        );
        trackEvent("quote_estimate_submit", {
          service_count: selectedSlugs.length,
          scope: scopeId,
        });
        return;
      }

      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setStatus("error");
      setFeedback(data?.error || "Could not submit right now. Please try again.");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please retry or message us on WhatsApp.");
    }
  };

  return (
    <div
      id="calculator"
      className="grid gap-8 rounded-[2rem] border border-line bg-surface p-6 sm:p-9 lg:grid-cols-12"
    >
      {/* Left: Interactive Service Selector */}
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="type-eyebrow inline-flex items-center gap-2 text-accent-ink">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Interactive Quote Calculator
          </span>
          <Badge variant="sample" size="sm">
            Indicative INR Ranges (TODO: verify)
          </Badge>
        </div>

        <h2 className="type-display-2 mt-3 text-ink">
          Select services to estimate your investment
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {options.map((opt) => {
            const active = selectedSlugs.includes(opt.slug);
            return (
              <button
                key={opt.slug}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(opt.slug)}
                className={cn(
                  "flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer",
                  active
                    ? "border-ink bg-canvas shadow-sm"
                    : "border-line bg-surface hover:border-ink/40"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold text-ink">
                      {opt.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-ink-secondary">
                    {opt.description}
                  </p>
                  <span className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-accent-ink">
                    {opt.billingType === "monthly" ? "Monthly Retainer" : "One-Time Project"}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    active
                      ? "border-ink bg-ink text-on-dark"
                      : "border-line bg-canvas text-transparent"
                  )}
                >
                  <Check className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Pace / Volume Multiplier */}
        <div className="mt-7 border-t border-line pt-6">
          <p className="type-eyebrow mb-3 text-ink-secondary">Campaign Pace &amp; Volume</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {SCOPE_MULTIPLIERS.map((item) => {
              const active = scopeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScopeId(item.id)}
                  className={cn(
                    "rounded-2xl border p-3.5 text-left transition-colors cursor-pointer",
                    active
                      ? "border-ink bg-ink text-on-dark"
                      : "border-line bg-canvas text-ink hover:border-ink"
                  )}
                >
                  <p className="font-display text-sm font-bold">{item.label}</p>
                  <p
                    className={cn(
                      "mt-0.5 text-xs",
                      active ? "text-on-dark-muted" : "text-ink-secondary"
                    )}
                  >
                    {item.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Live Estimate & Lead Submission Card */}
      <div className="flex flex-col justify-between rounded-3xl bg-dark p-6 text-on-dark sm:p-8 lg:col-span-5">
        <div>
          <p className="type-eyebrow text-accent">Your Estimated Range</p>

          {selectedSlugs.length === 0 ? (
            <p className="mt-4 text-sm text-on-dark-muted">
              Choose one or more services on the left to calculate an estimate range.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {totals.monthlyMax > 0 ? (
                <div className="rounded-2xl border border-line-dark bg-dark-elevated p-4">
                  <p className="text-xs text-on-dark-muted">Monthly Retainer Estimate</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-on-dark sm:text-3xl tabular-nums">
                    {formatInr(totals.monthlyMin)} – {formatInr(totals.monthlyMax)}
                    <span className="text-sm font-normal text-on-dark-muted"> / mo</span>
                  </p>
                </div>
              ) : null}

              {totals.oneTimeMax > 0 ? (
                <div className="rounded-2xl border border-line-dark bg-dark-elevated p-4">
                  <p className="text-xs text-on-dark-muted">One-Time Project Estimate</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-accent sm:text-3xl tabular-nums">
                    {formatInr(totals.oneTimeMin)} – {formatInr(totals.oneTimeMax)}
                  </p>
                </div>
              ) : null}

              <p className="text-xs text-on-dark-muted">
                Excludes third-party ad spend &amp; GST. Lock in an exact proposal below.
              </p>
            </div>
          )}
        </div>

        {/* Submit Estimate as Lead */}
        <div className="mt-7 border-t border-line-dark pt-6">
          {status === "success" ? (
            <div role="status" className="rounded-2xl border border-accent/40 bg-accent/10 p-5">
              <CheckCircle2 className="h-6 w-6 text-accent" aria-hidden="true" />
              <p className="mt-2 font-display text-lg font-bold text-on-dark">
                Proposal Request Received
              </p>
              <p className="mt-1 text-xs leading-relaxed text-on-dark-muted">
                {feedback}
              </p>
            </div>
          ) : (
            <form onSubmit={handleLeadSubmit} className="space-y-3">
              <p className="font-display text-base font-bold text-on-dark">
                Send this estimate to Stratwings
              </p>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                aria-label="Your name"
                className="h-11 w-full rounded-xl border border-line-dark bg-dark-elevated px-4 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:border-accent focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email *"
                aria-label="Work email"
                className="h-11 w-full rounded-xl border border-line-dark bg-dark-elevated px-4 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:border-accent focus:outline-none"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="WhatsApp / Phone"
                  aria-label="Phone number"
                  className="h-11 w-full rounded-xl border border-line-dark bg-dark-elevated px-4 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Brand / Company"
                  aria-label="Company name"
                  className="h-11 w-full rounded-xl border border-line-dark bg-dark-elevated px-4 text-sm text-on-dark placeholder:text-on-dark-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              {status === "error" && feedback ? (
                <p role="alert" className="text-xs text-accent">
                  {feedback}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-ink transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {status === "submitting" ? "Sending Estimate..." : "Get My Custom Proposal"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

