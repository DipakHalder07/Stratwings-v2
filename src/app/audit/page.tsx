import { CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { AuditForm } from "@/components/forms/AuditForm";

export const metadata = createPageMetadata({
  title: "Free Digital Marketing & Instagram Audit",
  description:
    "Drop your website URL or Instagram handle for a complimentary 15-point Reels, SEO, conversion, and paid-media teardown delivered by Stratwings within 48 hours.",
  path: "/audit",
});

const AUDIT_CHECKLIST = [
  "Instagram bio, grid first-impression & 3-second Reels retention teardown",
  "Website mobile speed, booking / checkout friction & Core Web Vitals check",
  "Google Business Profile & local search pack visibility benchmark",
  "Top 3 immediate 30-day quick wins prioritized by revenue impact",
];

export default function AuditPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      <section className="py-14 md:py-22">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p data-gsap-hero-fade className="type-eyebrow text-accent-ink">
              Complimentary Teardown
            </p>
            <h1 className="type-hero mt-4 text-ink">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-gsap-line className="block">
                  See what&apos;s quietly
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-gsap-line className="block">
                  leaking leads—for free.
                </span>
              </span>
            </h1>
            <p data-gsap-hero-fade className="type-lead mt-4 text-ink-secondary">
              No automated PDF spam. A senior strategist from our Siliguri or Bangalore
              studio personally reviews your website or Instagram and sends a plain-English
              action sheet within 48 hours.
            </p>

            <div
              data-gsap-hero-fade
              className="mt-8 rounded-3xl bg-dark p-6 text-on-dark sm:p-8"
            >
              <p className="type-eyebrow text-accent">What You Receive</p>
              <ul className="mt-4 space-y-3.5">
                {AUDIT_CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-on-dark/90">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-gsap-hero-fade className="lg:col-span-7">
            <AuditForm />
          </div>
        </div>
      </section>
    </GsapPageReveal>
  );
}
