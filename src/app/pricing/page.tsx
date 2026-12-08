import Link from "next/link";
import { Check } from "lucide-react";
import { CALCULATOR_SERVICES, PRICING_PACKAGES } from "@data/pricing";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { QuoteCalculator } from "@/components/pricing/QuoteCalculator";
import { CtaBand } from "@/components/shared/CtaBand";
import { cn } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Pricing & Quote Calculator",
  description:
    "Transparent digital marketing retainer packages and an interactive quote calculator from Stratwings. Estimate your social media, website, SEO, and paid ads investment.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      <EditorialPageHero
        lines={["Clear investment tiers,", "zero hidden agency fees."]}
        subtitle="Pick a proven retainer tier or build a custom mix of Reels, websites, SEO, and performance ads using our instant Quote Calculator below."
      />

      {/* 3 Package Cards */}
      <section className="border-b border-line pt-4 pb-16 md:pb-22">
        <div className="container-editorial">
          <div data-gsap-stagger-group className="grid gap-6 lg:grid-cols-3">
            {PRICING_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                data-gsap-stagger-item
                className={cn(
                  "flex flex-col justify-between rounded-[1.75rem] border p-7 sm:p-8",
                  pkg.highlighted
                    ? "border-white/12 bg-gradient-to-b from-[#17171D] to-[#0C0C10] text-on-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_32px_72px_-28px_rgba(14,14,17,0.55)]"
                    : "border-[#0E0E11]/10 bg-gradient-to-b from-white to-[#F9F7F2] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,1),0_20px_44px_-28px_rgba(14,14,17,0.1)]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold">{pkg.name}</h2>
                    {pkg.badge ? (
                      <Badge variant="accent" size="sm">
                        {pkg.badge}
                      </Badge>
                    ) : null}
                  </div>

                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      pkg.highlighted ? "text-on-dark-muted" : "text-ink-secondary"
                    )}
                  >
                    {pkg.tagline}
                  </p>

                  <div
                    className={cn(
                      "mt-6 border-y py-5",
                      pkg.highlighted ? "border-line-dark" : "border-line"
                    )}
                  >
                    <p
                      className={cn(
                        "font-display text-2xl font-extrabold sm:text-3xl",
                        pkg.highlighted ? "text-accent-on-dark" : "text-ink"
                      )}
                    >
                      {pkg.monthlyInrLabel}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-xs",
                        pkg.highlighted ? "text-on-dark-muted" : "text-ink-muted"
                      )}
                    >
                      Ideal for: {pkg.idealFor}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            pkg.highlighted ? "text-accent-on-dark" : "text-accent-ink"
                          )}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            pkg.highlighted ? "text-on-dark/90" : "text-ink-secondary"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    asChild
                    variant={pkg.highlighted ? "accent" : "primary"}
                    size="lg"
                    className="w-full justify-between"
                  >
                    <Link href={`/contact?budget=${encodeURIComponent(pkg.name)}`}>
                      <span>{pkg.ctaLabel}</span>
                      <ElongatedArrow />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quote Calculator */}
      <section className="py-16 md:py-22">
        <div className="container-editorial">
          <QuoteCalculator options={CALCULATOR_SERVICES} />
        </div>
      </section>

      <CtaBand
        headline="Start with a Free 15-Point Brand & Instagram Audit."
        description="Zero obligation. See where your quick growth wins are before committing to a retainer."
        primaryLabel="Request Free Audit"
        primaryHref="/audit"
        secondaryLabel="Talk on WhatsApp"
        secondaryHref="/contact"
      />
    </GsapPageReveal>
  );
}

