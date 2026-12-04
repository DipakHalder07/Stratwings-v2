import Link from "next/link";
import { MapPin } from "lucide-react";
import { AGENCY_TIMELINE, AGENCY_VALUES, OFFICE_AND_EVENT_GALLERY } from "@data/culture";
import { AGENCY_STATS } from "@data/stats";
import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { Counter } from "@/components/shared/Counter";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ClientGallerySection } from "@/components/work/ClientGallerySection";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = createPageMetadata({
  title: "About Stratwings — Our Story, Values & Studios",
  description:
    "Founded in 2023 and operating across Siliguri and Bangalore, Stratwings pairs studio storytelling with measurable digital marketing and web engineering.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      {/* Stark Editorial Title + Animated Hairline */}
      <EditorialPageHero
        lines={["We Bring Brands", "Built To Soar."]}
      />

      {/* Signature Schbang-Style Asymmetric 2-Column Editorial Mission Narrative */}
      <section className="pb-16 pt-4 md:pb-24">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div data-gsap-hero-fade className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold leading-[1.2] tracking-tight text-ink sm:text-3xl lg:text-[2rem]">
                Our mission — bringing flagship creative craft and measurable growth to
                ambitious brands across India.
              </h2>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="primary" size="md">
                  <Link href="/team">
                    <span>Meet The Team</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="md">
                  <Link href="/culture">
                    <span>Explore Culture</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
              </div>
            </div>

            <div
              data-gsap-hero-fade
              className="space-y-5 text-[15px] leading-[1.8] text-ink-secondary sm:text-base lg:col-span-7"
            >
              <p>
                Stratwings started in Siliguri in 2023 when four multidisciplinary
                freelancers joined forces around one stubborn conviction: brands outside
                legacy agency boardrooms deserve the same creative taste, production
                rigor, and commercial accountability as global flagships.
              </p>
              <p>
                Rather than splitting strategy, Reels production, performance media, SEO,
                and web engineering across disconnected vendors, we unite every discipline
                inside lean, senior-led pods operating out of{" "}
                <strong className="font-semibold text-ink">Siliguri</strong> and{" "}
                <strong className="font-semibold text-ink">Bangalore</strong>.
              </p>
              <p>
                That integrated model lets us shoot a luxury resort twilight tour on
                Friday, ship high-retention vertical cuts by Tuesday, wire WhatsApp
                booking funnels by Thursday, and optimize Meta &amp; Google spend against
                real revenue every single week.
              </p>
            </div>
          </div>

          {/* Crisp Animated Stats Bar */}
          <div
            data-gsap-stagger-group
            className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-10 md:mt-18 md:grid-cols-4"
          >
            {AGENCY_STATS.map((stat) => (
              <div key={stat.id} data-gsap-stagger-item>
                <p className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium text-ink-secondary sm:text-sm">
                  {stat.label} {stat.isSampleData ? "(sample)" : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values — "Our Principles" */}
      <section className="border-y border-line bg-surface py-16 md:py-24">
        <div className="container-editorial">
          <SectionHeading
            title="Four operating principles we never compromise."
            className="mb-10"
          />
          <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-2">
            {AGENCY_VALUES.map((val) => (
              <div
                key={val.index}
                data-gsap-stagger-item
                className="rounded-3xl border border-[#0E0E11]/10 bg-gradient-to-b from-white to-[#F7F4EE] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_-28px_rgba(14,14,17,0.08)] hover:border-[#0E0E11]/30 sm:p-8"
              >
                <span className="font-display text-sm font-bold text-accent-ink tabular-nums">
                  {val.index}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  {val.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Timeline */}
      <section className="border-b border-line bg-dark py-18 text-on-dark md:py-24">
        <div className="container-editorial">
          <SectionHeading
            title="From a four-person desk to a two-city creative & growth partner."
            tone="dark"
            className="mb-12"
          />
          <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AGENCY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                data-gsap-stagger-item
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#17171D] to-[#111116] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
              >
                <div>
                  <span className="font-display text-3xl font-extrabold text-accent">
                    {milestone.year}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-on-dark">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-on-dark-muted">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Studios */}
      <section className="border-b border-line bg-canvas py-16 md:py-22">
        <div className="container-editorial">
          <SectionHeading
            title="Two cities. One connected studio."
            description="Drop by for a coffee and strategy teardown in Siliguri or Bengaluru."
            className="mb-10"
          />
          <div data-gsap-stagger-group className="grid gap-6 md:grid-cols-2">
            {SITE_CONFIG.offices.map((office) => (
              <div
                key={office.id}
                data-gsap-stagger-item
                className="rounded-3xl border border-[#0E0E11]/10 bg-white/90 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_-28px_rgba(14,14,17,0.09)] hover:border-[#0E0E11]/30"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {office.label}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                  {office.city}
                </h3>
                <address className="mt-2 not-italic text-sm leading-relaxed text-ink-secondary">
                  {office.addressLine1}
                  <br />
                  {office.addressLine2}
                  <br />
                  {office.cityStateZip}
                </address>
                <a
                  href={office.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-ink hover:text-accent-ink"
                >
                  <span>Open in Google Maps</span>
                  <ElongatedArrow />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio & BTS Gallery (reusing accessible Lightbox) */}
      <ClientGallerySection
        title="Inside our desks, camera rigs & review walls."
        images={OFFICE_AND_EVENT_GALLERY}
      />

      <CtaBand
        headline="Ready to build with a team that treats your growth like its own?"
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Open Roles"
        secondaryHref="/careers"
      />
    </GsapPageReveal>
  );
}
