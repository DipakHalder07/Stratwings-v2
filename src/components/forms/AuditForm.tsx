"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Sparkles } from "lucide-react";
import { auditSchema, type AuditFormValues } from "@/lib/validation/forms";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { trackEvent } from "@/lib/analytics";

const GOALS = [
  "Grow Instagram Reels reach & local followers",
  "Generate more direct bookings / table inquiries",
  "Improve Google Maps & Local SEO rankings",
  "Fix website conversion & page speed",
  "Improve Meta / Google Ads ROAS",
];

export function AuditForm() {
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuditFormValues>({
    resolver: zodResolver(auditSchema),
    defaultValues: {
      brandTarget: "",
      email: "",
      goal: GOALS[0],
      phone: "",
      notes: "",
      website: "",
    },
  });

  const onSubmit = async (values: AuditFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string }
        | null;

      if (response.ok) {
        setSuccessMsg(
          data?.message ||
            "Audit request locked in! Look out for our 15-point teardown within 48 hours."
        );
        trackEvent("form_submit", { form: "free_audit", goal: values.goal });
        reset();
        return;
      }

      setServerError(data?.error || "Could not submit your request. Please try again.");
    } catch {
      setServerError("Network error. Please retry in a moment.");
    }
  };

  if (successMsg) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-accent/40 bg-accent-soft p-8 sm:p-10"
      >
        <CheckCircle2 className="h-8 w-8 text-accent-ink" aria-hidden="true" />
        <h2 className="type-display-3 mt-4 text-ink">You&apos;re in the Audit Queue!</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {successMsg}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-xs font-semibold text-on-dark hover:bg-accent hover:text-ink"
          >
            <span>Explore Case Studies While You Wait</span>
            <ElongatedArrow />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[2rem] border border-line bg-surface p-6 sm:p-9"
    >
      <span className="type-eyebrow inline-flex items-center gap-1.5 text-accent-ink">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        100% Free · Zero Sales Pressure
      </span>
      <h2 className="type-display-3 mt-2 text-ink">Request your 48-hour brand teardown</h2>

      {/* Hidden honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("website")}
        className="hidden"
      />

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="audit-target" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Website URL or Instagram Handle *
          </label>
          <input
            id="audit-target"
            type="text"
            {...register("brandTarget")}
            placeholder="https://yourbrand.com or @yourbrand"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
          />
          {errors.brandTarget ? (
            <p className="mt-1.5 text-xs text-accent-ink">{errors.brandTarget.message}</p>
          ) : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="audit-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Where should we send the audit? *
            </label>
            <input
              id="audit-email"
              type="email"
              autoComplete="email"
              {...register("email")}
              placeholder="you@brand.com"
              className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1.5 text-xs text-accent-ink">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="audit-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              WhatsApp Number (Optional)
            </label>
            <input
              id="audit-phone"
              type="tel"
              {...register("phone")}
              placeholder="+91 98XXX XXXXX"
              className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="audit-goal" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Primary Growth Goal *
          </label>
          <select
            id="audit-goal"
            {...register("goal")}
            className="mt-2 h-11 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink focus:border-ink focus:outline-none"
          >
            {GOALS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="audit-notes" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Anything specific we should check? (Optional)
          </label>
          <textarea
            id="audit-notes"
            rows={3}
            {...register("notes")}
            placeholder="E.g. festive booking season coming up, low Instagram saves, slow mobile checkout..."
            className="mt-2 w-full rounded-2xl border border-line bg-canvas p-4 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      {serverError ? (
        <p role="alert" className="mt-4 text-sm font-medium text-accent-ink">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-ink px-8 text-sm font-bold text-on-dark transition-colors hover:bg-accent hover:text-ink disabled:opacity-60 cursor-pointer sm:w-auto"
      >
        <span>{isSubmitting ? "Submitting..." : "Send My Free Brand Audit"}</span>
        <ElongatedArrow />
      </button>
    </form>
  );
}

