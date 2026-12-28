import { Suspense } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ContactForm } from "@/components/forms/ContactForm";
import Booker from "@/components/shared/CalBooker";

export const metadata = createPageMetadata({
  title: "Contact Our Digital Marketing Team",
  description:
    "Talk to Stratwings in Siliguri about social media, SEO, ads, websites, branding, or video. Send a message, WhatsApp, call, or book a free 30-minute call.",
  path: "/contact",
});

const STUDIO_SHOWCASE_FRAMES = [
  {
    src: "/images/cases/hashtag-film-1.jpg",
    alt: "Blue craft cocktail filmed by Stratwings at Hashtag Siliguri",
    credit: "Shot by Stratwings Motion Studio",
  },
  {
    src: "/images/cases/nouri-still-2.jpg",
    alt: "Nouri Restaurant storefront filmed by Stratwings in Siliguri",
    credit: "Produced by Stratwings Editorial",
  },
  {
    src: "/images/real/grand-casa-lobby.jpg",
    alt: "Hospitality architectural photography by Stratwings",
    credit: "Directed by Stratwings Hospitality Pod",
  },
];

const OFFICE_IMAGES: Record<string, { src: string; alt: string }> = {
  siliguri: {
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "Stratwings Siliguri studio campaign production location",
  },
};

export default function ContactPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd
        data={buildWebPageJsonLd({
          type: "ContactPage",
          name: "Contact Stratwings Siliguri Studio",
          description:
            "Start a brand film, commercial shoot, 3D CGI reel, or creative project with Stratwings.",
          path: "/contact",
        })}
      />
      {/* 1. Split Hero: Minimalist Underline Form Left + Full-Bleed Studio Imagery Right */}
      <section className="relative z-[1] bg-white text-black">
        <div className="flex flex-col-reverse lg:flex-row lg:items-start">
          {/* Left Column: Heading + Editorial Brief Form */}
          <div className="w-full px-[5%] pb-16 pt-10 lg:w-[60%] lg:pr-[7vw] lg:pb-24 lg:pt-12">
            <h1 data-gsap-split className="text-[24px] font-bold leading-[1.2] text-black sm:text-[30px]">
              Drop Us A Message
            </h1>

            <p data-gsap-hero-fade className="mt-4 max-w-xl text-[15px] leading-[1.6] text-black sm:text-base">
              We&apos;re excited to work with you soon! Please drop an email with your details &amp;
              requirements to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-bold text-black underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <p data-gsap-hero-fade className="mt-2 max-w-xl text-[15px] leading-[1.6] text-black sm:text-base">
              You can also fill this form &amp; we&apos;ll get back in 1 business day.
            </p>

            <div data-gsap-hero-fade className="mt-10">
              <Suspense fallback={<div className="h-[580px] bg-[#f4f4f4]" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Right Column: Clean Edge-to-Edge Studio Showcase Photography */}
          <div className="w-full shrink-0 bg-black lg:w-[40%]">
            {STUDIO_SHOWCASE_FRAMES.map((frame, idx) => (
              <figure
                key={frame.src}
                data-gsap-clip={idx > 0 ? "" : undefined}
                className={
                  idx > 0
                    ? "relative hidden aspect-[808/632] w-full overflow-hidden lg:block"
                    : "relative aspect-[808/632] w-full overflow-hidden"
                }
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute right-[3%] bottom-[3%] z-[1] text-xs font-normal text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                  {frame.credit}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Clean Bordered Offices & Direct Channels (Schbang Contact Row Pattern) */}
      <section id="offices" className="relative z-[1] bg-white px-[5%] pb-16 lg:pb-24">
        <div data-gsap-children className="divide-y divide-black/15 border-t border-black/15">
          {SITE_CONFIG.offices.map((office) => {
            const media = OFFICE_IMAGES[office.id] ?? {
              src: "/images/real/grand-casa-rooftop.jpg",
              alt: `${office.city} office studio visual`,
            };

            return (
              <div
                key={office.id}
                className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-center md:gap-8 lg:py-14"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e6e5e5] md:col-span-3">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 22vw, 90vw"
                    className="object-cover"
                  />
                </div>

                <div className="md:col-span-3">
                  <h2 className="text-[28px] font-bold leading-[1.2] text-black lg:text-[36.8px]">
                    {office.city}
                  </h2>
                </div>

                <div className="md:col-span-3">
                  <address className="not-italic text-sm leading-[1.6] text-black lg:text-[15px]">
                    {office.addressLine1}, {office.addressLine2}, {office.cityStateZip}
                  </address>
                </div>

                <div className="flex flex-col items-start gap-1.5 md:col-span-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm font-bold text-black underline-offset-4 hover:underline lg:text-[15px]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="text-sm font-normal text-black underline-offset-4 hover:underline lg:text-[15px]"
                  >
                    {office.phone}
                  </a>
                  <a
                    href={office.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-normal text-black underline underline-offset-4 lg:text-[15px]"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            );
          })}

          {/* Direct WhatsApp, Calls & Discovery Scheduling Row */}
          <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:items-center md:gap-8 lg:py-14">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e6e5e5] md:col-span-3">
              <Image
                src="/images/real/chalsa-showreel-poster.jpg"
                alt="Stratwings production camera crew on set"
                fill
                loading="lazy"
                sizes="(min-width: 768px) 22vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[28px] font-bold leading-[1.2] text-black lg:text-[36.8px]">
                Direct
              </h2>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm leading-[1.6] text-black lg:text-[15px]">
                For new project briefs, WhatsApp conversations, or scheduling a 30-minute strategy
                call (Monday to Saturday, 10:00 AM to 7:00 PM IST).
              </p>
            </div>

            <div className="flex flex-col items-start gap-1.5 md:col-span-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-black underline-offset-4 hover:underline lg:text-[15px]"
              >
                WhatsApp {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="text-sm font-bold text-black underline-offset-4 hover:underline lg:text-[15px]"
              >
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href="#book-call"
                className="text-sm font-normal text-black underline underline-offset-4 lg:text-[15px]"
              >
                Schedule a Discovery Call
              </a>
            </div>
          </div>
          {/* Embedded Cal.com Booker */}
          <div id="book-call" className="scroll-mt-24 border-t border-[#e0e0e0] py-12 lg:py-16">
            <div className="mb-8 max-w-2xl">
              <h2 className="text-[28px] font-bold leading-[1.2] text-black lg:text-[36.8px]">
                Book a Discovery Call
              </h2>
              <p className="mt-2 text-sm leading-[1.6] text-[#3F3F46] lg:text-[15px]">
                Pick a date and time below to schedule a 1-1 strategy session with our team.
              </p>
            </div>
            <Booker />
          </div>
        </div>
      </section>
    </GsapPageReveal>
  );
}
