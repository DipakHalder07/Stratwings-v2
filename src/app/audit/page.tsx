import { CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { AuditForm } from "@/components/forms/AuditForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Free Brand Film, Reels & Growth Audit",
  description:
    "Submit your Instagram handle or website for a free 15-point Reels hook, video retention, brand positioning, and conversion teardown within 48 hours.",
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
    <GsapPageReveal className="bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Audit", path: "/audit" },
        ])}
      />
      <section className="py-14 md:py-22">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h1 className="type-hero text-ink">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-gsap-line className="block">
                  See what&apos;s quietly
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-gsap-line className="block">
                  leaking leads, for free.
                </span>
              </span>
            </h1>
            <p data-gsap-hero-fade className="type-lead mt-4 text-ink-secondary">
              No automated PDF spam. A senior producer and strategist from our Siliguri studio
              personally reviews your Reels, visual identity, and website and sends an actionable
              teardown within 48 hours.
            </p>

            <div
              data-gsap-hero-fade
              className="mt-8 rounded-3xl bg-dark p-6 text-on-dark sm:p-8"
            >
              <p className="font-display text-base font-bold text-on-dark">What You Receive</p>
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
