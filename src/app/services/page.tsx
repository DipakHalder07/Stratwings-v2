import Link from "next/link";
import { Check } from "lucide-react";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata = createPageMetadata({
  title: "Services & Growth Capabilities",
  description:
    "Full-funnel digital marketing services from Stratwings: Social Media Marketing, Website Design & Development, SEO, Paid Ads (PPC), Branding, Content Marketing, Email Automation, and Analytics.",
  path: "/services",
});

export default async function ServicesOverviewPage() {
  const services = await getAllServices();

  return (
    <GsapPageReveal className="bg-canvas">
      <EditorialPageHero
        lines={["Eight specialized disciplines.", "Zero siloed hand-offs."]}
        subtitle="Creative works harder when your Reels director sits beside your performance media buyer and web engineer. Explore every capability we run in-house across Siliguri and Bangalore."
        actions={
          <>
            <Button asChild variant="primary" size="md">
              <Link href="/pricing">
                <span>Estimate Project Cost</span>
                <ElongatedArrow />
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/audit">
                <span>Request Free Audit</span>
                <ElongatedArrow />
              </Link>
            </Button>
          </>
        }
      />

      {/* All 8 Service Cards — GSAP ScrollTrigger Staggered Editorial Grid */}
      <section className="pt-4 pb-18 md:pb-24">
        <div className="container-editorial">
          <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.slug}
                data-gsap-stagger-item
                className="group flex flex-col justify-between rounded-[2rem] border border-[#0E0E11]/10 bg-gradient-to-b from-white to-[#F9F7F2] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_20px_44px_-28px_rgba(14,14,17,0.1)] hover:border-[#0E0E11]/30 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-accent-ink tabular-nums">
                      {service.index}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {service.startingPriceLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink group-hover:text-accent-ink">
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.shortSummary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-[13px]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ink"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent-ink"
                  >
                    <span>Explore</span>
                    <ElongatedArrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How We Operate */}
      <section className="border-y border-line bg-dark py-18 text-on-dark md:py-24">
        <div className="container-editorial">
          <SectionHeading
            title="How every Stratwings sprint compounds month over month."
            tone="dark"
            className="mb-10"
          />
          <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "Week 1",
                title: "Audit, Tracking & Strategy Lock",
                desc: "We clean up GA4/Meta pixels, benchmark local competitors, and agree on one north-star revenue metric.",
              },
              {
                step: "Weeks 2–4",
                title: "Production & Funnel Launch",
                desc: "Shoots, Reels editing, brand refreshes, landing pages, and initial ad creative matrices go live rapidly.",
              },
              {
                step: "Monthly Loop",
                title: "Test, Cut Waste & Scale Winners",
                desc: "Bi-weekly creative iterations and transparent plain-English dashboards ensure budgets flow only to what converts.",
              },
            ].map((item) => (
              <div
                key={item.step}
                data-gsap-stagger-item
                className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#17171D] to-[#111116] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                <h3 className="font-display text-xl font-bold text-on-dark">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-on-dark-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        headline="Build a custom scope in 60 seconds with our Quote Calculator."
        primaryLabel="Open Quote Calculator"
        primaryHref="/pricing#calculator"
        secondaryLabel="Book a Discovery Call"
        secondaryHref="/contact"
      />
    </GsapPageReveal>
  );
}
