import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Website terms of use, portfolio disclaimers, and engagement overview for Stratwings Digital Marketing Agency.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <GsapPageReveal className="bg-canvas pb-20">
      <EditorialPageHero
        eyebrow="Legal · Last updated December 2026"
        lines={["Terms of Service"]}
        subtitle="By accessing stratwings.com, you agree to the terms below governing website use, estimates, and intellectual property."
      />

      <div className="container-editorial max-w-4xl">
        <div
          data-gsap-stagger-group
          className="space-y-8 pt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]"
        >
          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Indicative Estimates &amp; Scopes
            </h2>
            <p className="mt-2">
              Pricing tiers and Quote Calculator ranges shown on this website are indicative
              estimates only and do not constitute a binding quote. Final deliverables,
              timelines, and fees are governed solely by a signed Statement of Work (SOW).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              2. Portfolio &amp; Results Disclaimer
            </h2>
            <p className="mt-2">
              Marketing outcomes vary by market, ad budget, offer strength, and seasonality.
              Case study examples and flagged sample metrics illustrate methodology rather
              than guaranteed future performance.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All original copy, code, visual design systems, and editorial content on this
              site belong to {SITE_CONFIG.legalName}. Client marks and names remain the
              property of their respective owners.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              4. Governing Law &amp; Contact
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of India. Questions may be sent to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-accent-ink underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </GsapPageReveal>
  );
}

