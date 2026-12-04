"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { INDUSTRIES } from "@data/industries";
import { SERVICES } from "@data/services";
import { contactSchema, type ContactFormValues } from "@/lib/validation/forms";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const BUDGET_OPTIONS = [
  "Under ₹35,000 / mo",
  "₹35,000 – ₹75,000 / mo",
  "₹75,000 – ₹1,50,000 / mo",
  "₹1,50,000+ / mo",
  "One-Time Website / Branding Sprint",
  "Not sure yet — guide me",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const [submittedMessage, setSubmittedMessage] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const presetIndustry = searchParams.get("industry") || "hotels-resorts";
  const presetService = searchParams.get("service") || "social-media-marketing";
  const presetBudget = searchParams.get("budget") || "";
  const presetRef = searchParams.get("ref") || "";

  const matchedIndustry = INDUSTRIES.some((i) => i.slug === presetIndustry)
    ? presetIndustry
    : INDUSTRIES[0].slug;

  const matchedService = SERVICES.some((s) => s.slug === presetService)
    ? presetService
    : SERVICES[0].slug;

  const {
    register,
    control,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      industry: matchedIndustry,
      service: matchedService,
      budget: presetBudget || BUDGET_OPTIONS[1],
      message: presetRef
        ? `Hi Stratwings team — I loved the ${presetRef} case study and would like to explore similar growth results for our brand.`
        : "",
      website: "",
    },
  });

  const selectedService = useWatch({ control, name: "service" });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string }
        | null;

      if (response.ok) {
        setSubmittedMessage(
          data?.message ||
            "Thanks for reaching out! Our team will respond within one business day."
        );
        trackEvent("form_submit", {
          form: "contact",
          industry: values.industry,
          service: values.service,
        });
        reset();
        return;
      }

      setServerError(data?.error || "Could not send your message. Please try again.");
    } catch {
      setServerError("Network error. Please retry or message us directly on WhatsApp.");
    }
  };

  if (submittedMessage) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-accent/40 bg-accent-soft p-8 sm:p-10"
      >
        <CheckCircle2 className="h-8 w-8 text-accent-ink" aria-hidden="true" />
        <h2 className="type-display-3 mt-4 text-ink">Brief Received!</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {submittedMessage}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmittedMessage(null)}
            className="rounded-full border border-ink bg-transparent px-5 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-on-dark cursor-pointer"
          >
            Send Another Inquiry
          </button>
          <a
            href={buildWhatsAppUrl("Hi Stratwings! I just submitted a project brief on your website.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-on-dark hover:bg-accent hover:text-ink"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Fast-Track on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {/* Hidden honeypot anti-spam trap */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("website")}
        className="hidden"
      />

      {/* Minimalist Editorial Underline Inputs */}
      <div className="space-y-7">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[15px] font-medium text-ink"
          >
            Your Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            {...register("name")}
            placeholder="Full name"
            className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-muted/55 transition-colors focus:border-ink focus:outline-none"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-accent-ink">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-[15px] font-medium text-ink"
          >
            Your Brand / Organization&apos;s Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            {...register("company")}
            placeholder="Your hotel, cafe, label, or business"
            className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-muted/55 transition-colors focus:border-ink focus:outline-none"
          />
          {errors.company ? (
            <p className="mt-1.5 text-xs text-accent-ink">{errors.company.message}</p>
          ) : null}
        </div>

        <div className="grid gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[15px] font-medium text-ink"
            >
              Your Email <span className="text-accent">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              {...register("email")}
              placeholder="you@brand.com"
              className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-muted/55 transition-colors focus:border-ink focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1.5 text-xs text-accent-ink">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-[15px] font-medium text-ink"
            >
              Your Number / WhatsApp <span className="text-accent">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              {...register("phone")}
              placeholder="+91 98XXX XXXXX"
              className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-muted/55 transition-colors focus:border-ink focus:outline-none"
            />
            {errors.phone ? (
              <p className="mt-1.5 text-xs text-accent-ink">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        {/* Interactive Service Pill Selector (synced with #contact-service input) */}
        <div className="pt-2">
          <label
            htmlFor="contact-service"
            className="block text-[15px] font-medium text-ink"
          >
            Which service are you most interested in? <span className="text-accent">*</span>
          </label>
          <input id="contact-service" type="hidden" {...register("service")} />
          <div
            role="radiogroup"
            aria-label="Primary Service"
            className="mt-3.5 flex flex-wrap gap-2.5"
          >
            {SERVICES.map((svc) => {
              const active = selectedService === svc.slug;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setValue("service", svc.slug, { shouldValidate: true })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-all duration-200 cursor-pointer",
                    active
                      ? "border-ink bg-ink font-semibold text-on-dark"
                      : "border-ink/25 bg-transparent text-ink hover:border-ink"
                  )}
                >
                  {svc.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-7 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-industry"
              className="block text-[15px] font-medium text-ink"
            >
              Industry <span className="text-accent">*</span>
            </label>
            <select
              id="contact-industry"
              {...register("industry")}
              className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink focus:border-ink focus:outline-none"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind.slug} value={ind.slug}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="block text-[15px] font-medium text-ink"
            >
              Approximate Budget <span className="text-accent">*</span>
            </label>
            <select
              id="contact-budget"
              {...register("budget")}
              className="mt-1.5 w-full border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink focus:border-ink focus:outline-none"
            >
              {presetBudget && !BUDGET_OPTIONS.includes(presetBudget) ? (
                <option value={presetBudget}>{presetBudget}</option>
              ) : null}
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[15px] font-medium text-ink"
          >
            Project Goals &amp; Timeline <span className="text-accent">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={3}
            {...register("message")}
            placeholder="Share your Instagram handle or website URL, target city, and what success looks like in the next 90 days..."
            className="mt-1.5 w-full resize-y border-b border-ink/30 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink-muted/55 transition-colors focus:border-ink focus:outline-none"
          />
          {errors.message ? (
            <p className="mt-1.5 text-xs text-accent-ink">{errors.message.message}</p>
          ) : null}
        </div>
      </div>

      {serverError ? (
        <p role="alert" className="text-sm font-medium text-accent-ink">
          {serverError}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink px-8 text-sm font-semibold text-on-dark transition-all duration-200 hover:bg-accent hover:text-ink disabled:opacity-60 cursor-pointer"
        >
          <span>{isSubmitting ? "Sending Brief..." : "Send Project Brief"}</span>
          <ElongatedArrow />
        </button>

        <p className="text-xs text-ink-muted">
          Protected by spam verification · Avg. reply &lt; 24 hours
        </p>
      </div>
    </form>
  );
}
