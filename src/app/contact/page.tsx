import { Suspense } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = createPageMetadata({
  title: "Contact Stratwings — Siliguri & Bangalore Offices",
  description:
    "Start a digital marketing, Reels production, SEO, or website project with Stratwings. Reach our Siliguri and Bangalore studios via form, WhatsApp, phone, or discovery call.",
  path: "/contact",
});

const STUDIO_SHOWCASE_FRAMES = [
  {
    src: "/images/placeholders/case-raag.jpg",
    alt: "Moody bar cinematography shot by Stratwings Studio",
    credit: "Shot by Stratwings Motion Studio",
  },
  {
    src: "/images/placeholders/case-anuraaga.jpg",
    alt: "Editorial bridal couture lookbook produced by Stratwings",
    credit: "Produced by Stratwings Editorial",
  },
  {
    src: "/images/placeholders/case-grand-casa.jpg",
    alt: "Twilight resort campaign photography by Stratwings",
    credit: "Directed by Stratwings Hospitality Pod",
  },
];

export default function ContactPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      {/* Schbang-Inspired Split: Minimalist Underline Form Left + Full-Bleed Studio Reel Right */}
      <section className="border-b border-line pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Bold Editorial Heading + Underline Form */}
          <div className="lg:col-span-7">
            <p data-gsap-hero-fade className="type-eyebrow text-ink-muted">
              Got An Idea?
            </p>
            <h1 className="type-hero mt-3 text-ink">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-gsap-line className="block">
                  Drop Us A Message
                </span>
              </span>
            </h1>
            <p
              data-gsap-hero-fade
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-secondary sm:text-base"
            >
              We&apos;re excited to work with you soon! Write directly to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or fill out this brief and our Siliguri or Bangalore leads will reply within
              1 business day.
            </p>

            <div data-gsap-hero-fade className="mt-10">
              <Suspense
                fallback={
                  <div className="h-[580px] rounded-3xl border border-line bg-surface" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Right: Editorial Studio Imagery Stack + Instant Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            {/* Vertical Photography Reel Stack */}
            <div data-gsap-stagger-group className="overflow-hidden rounded-3xl border border-line bg-dark">
              {STUDIO_SHOWCASE_FRAMES.map((frame, idx) => (
                <div
                  key={frame.src}
                  data-gsap-stagger-item
                  className="group relative aspect-[4/3] w-full overflow-hidden border-b border-line-dark last:border-b-0"
                >
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent"
                  />
                  <span className="absolute right-4 bottom-3.5 text-xs font-medium tracking-wide text-white/90">
                    {frame.credit}
                  </span>
                </div>
              ))}
            </div>

            {/* Instant Direct Contact Card */}
            <div data-gsap-reveal className="rounded-3xl bg-dark p-7 text-on-dark">
              <p className="type-eyebrow text-accent">Prefer Instant Chat?</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-on-dark">
                Talk directly with Stratwings
              </h2>
              <p className="mt-1.5 text-sm text-on-dark-muted">
                Monday to Saturday, 10:00 AM – 7:00 PM IST.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-between rounded-full bg-[#25D366] px-6 text-sm font-bold text-[#082414] transition-colors hover:bg-[#1ebe5d]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                    WhatsApp {SITE_CONFIG.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex h-12 items-center justify-between rounded-full border border-line-dark px-6 text-sm font-semibold text-on-dark transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    Call {SITE_CONFIG.phoneDisplay}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex h-12 items-center justify-between rounded-full border border-line-dark px-6 text-sm font-semibold text-on-dark transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    {SITE_CONFIG.email}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Calendly / Discovery Call Booking Card */}
            <div data-gsap-reveal className="rounded-3xl border border-line bg-surface p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="type-eyebrow inline-flex items-center gap-1.5 text-accent-ink">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Book a Slot
                </span>
                <Badge variant="outline" size="sm">
                  20 Min · Free
                </Badge>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">
                Schedule a Strategy Discovery Call
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Skip the email ping-pong and pick a live slot with our growth leads (TODO:
                connect your live Calendly / Cal.com link via{" "}
                <code className="rounded bg-canvas px-1 text-xs">NEXT_PUBLIC_BOOKING_URL</code>).
              </p>
              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex h-11 w-full items-center justify-between rounded-full bg-ink px-6 text-sm font-semibold text-on-dark transition-colors hover:bg-accent hover:text-ink"
              >
                <span>Open Booking Calendar</span>
                <ElongatedArrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Both Offices with Map Embeds */}
      <section id="offices" className="bg-surface py-16 md:py-22">
        <div className="container-editorial">
          <div data-gsap-reveal className="mb-10">
            <p className="type-eyebrow text-accent-ink">Visit Our Studios</p>
            <h2 className="type-display-2 mt-2 text-ink">Siliguri &amp; Bangalore Offices</h2>
          </div>

          <div data-gsap-stagger-group className="grid gap-8 lg:grid-cols-2">
            {SITE_CONFIG.offices.map((office) => (
              <div
                key={office.id}
                data-gsap-stagger-item
                className="overflow-hidden rounded-3xl border border-line bg-canvas"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {office.label}
                    </span>
                    <a
                      href={office.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent-ink"
                    >
                      <span>Directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                    {office.city}
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-ink-secondary">
                    {office.addressLine1}, {office.addressLine2}, {office.cityStateZip}
                  </address>
                </div>

                <div className="h-64 w-full border-t border-line bg-subtle">
                  <iframe
                    title={`${office.label} Map`}
                    src={office.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </GsapPageReveal>
  );
}
