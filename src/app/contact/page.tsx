import { Suspense } from "react";
import Image from "next/image";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildWhatsAppUrl } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormSkeleton } from "@/components/forms/ContactFormSkeleton";
import { Button } from "@/components/ui/button";
import Booker from "@/components/shared/CalBooker";

export const metadata = createPageMetadata({
  title: "Contact Our Digital Marketing Team",
  description:
    "Talk to Stratwings, a digital marketing agency in Siliguri. Tell us about your brand by form, WhatsApp or phone, or book a free 30-minute call.",
  path: "/contact",
});

const STACK_PHOTOS = [
  {
    src: "/images/team/stratwings-team-group.jpg",
    alt: "The Stratwings team in Siliguri",
  },
  {
    src: "/images/team/one-year-team.jpg",
    alt: "The Stratwings team at the 1 year party",
  },
  {
    src: "/images/team/one-year-cake.jpg",
    alt: "The Stratwings team cutting the 1 year cake",
  },
];

const CONTACT_CHANNELS = [
  {
    label: "WhatsApp",
    value: SITE_CONFIG.phoneDisplay,
    href: buildWhatsAppUrl(),
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Call",
    value: SITE_CONFIG.phoneDisplay,
    href: `tel:${SITE_CONFIG.phoneRaw}`,
    icon: Phone,
    external: false,
  },
  {
    label: "Email",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
    icon: Mail,
    external: false,
  },
];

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
          name: "Contact Stratwings Siliguri",
          description:
            "Contact Stratwings in Siliguri about social media, SEO, ads, websites, branding or video.",
          path: "/contact",
        })}
      />
      {/* 1. Message form beside an edge-to-edge photo stack */}
      <section className="relative z-[1] bg-white">
        <div className="container-editorial flex flex-col-reverse gap-10 py-10 sm:py-14 lg:flex-row lg:gap-14 lg:py-16">
          <div className="w-full lg:w-[60%]">
            <h1 className="type-hero text-ink">
              Got a brand? Let&apos;s talk.
            </h1>
            <p data-gsap-hero-fade className="mt-3 text-base text-ink-secondary">
              Got a problem? Even better. We reply within one business day.
            </p>
            <div data-gsap-hero-fade className="mt-10">
              <Suspense fallback={<ContactFormSkeleton />}>
                <ContactForm />
              </Suspense>
            </div>
            <ul className="mt-12 divide-y divide-line border-t border-line">
              {CONTACT_CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 py-4 text-ink hover:text-accent-ink"
                  >
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="text-[15px] text-ink-secondary">{label}</span>
                    <span className="ml-auto text-right text-[15px] font-semibold">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* On desktop the photos share the column height, so the stack always ends level with the form */}
          <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-[20px] lg:w-[40%]">
            {STACK_PHOTOS.map((photo, idx) => (
              <div
                key={photo.src}
                className={`relative aspect-[808/632] w-full overflow-hidden bg-subtle lg:aspect-auto lg:min-h-[380px] lg:flex-1 ${
                  idx > 0 ? "hidden lg:block" : ""
                }`}
              >
                <SkeletonImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes={idx === 0 ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 40vw, 1px"}
                  className="object-cover"
                  skeletonTone="light"
                  skeletonSize="md"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Contact address and map */}
      <section id="offices" className="relative z-[1] scroll-mt-16 bg-subtle py-16 lg:py-20">
        {SITE_CONFIG.offices.map((office) => (
          <div key={office.id} className="container-editorial">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="type-display-2 text-ink">Come say hi in Siliguri</h2>
                <address className="mt-3 text-base leading-[1.6] text-ink-secondary not-italic">
                  {office.addressLine1}, {office.addressLine2}, {office.cityStateZip}
                </address>
              </div>
              <Button asChild variant="outline" size="md" className="w-full sm:w-auto">
                <a href={office.mapsQueryUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4" aria-hidden="true" />
                  Get Directions
                </a>
              </Button>
            </div>
            <div className="mt-8 h-[340px] overflow-hidden rounded-[20px] bg-subtle sm:h-[420px] lg:h-[460px]">
              <iframe
                src={office.mapsEmbedUrl}
                title={`Map showing the Stratwings office in ${office.city}`}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-full w-full border-0 dark:invert-[0.9] dark:hue-rotate-180 dark:contrast-[0.95]"
              />
            </div>
          </div>
        ))}
      </section>

      {/* 3. Discovery call */}
      <section id="book-call" className="relative z-[1] scroll-mt-16 bg-white py-16 lg:py-20">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="type-display-2 text-ink">Rather just talk?</h2>
              <p className="mt-3 flex items-center gap-2.5 text-[15px] text-ink-secondary">
                <Clock className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                Book a free 30-minute call. Pick a slot, bring your questions.
              </p>
            </div>
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/team/naman-agarwal.jpg"
                alt="Naman Agarwal"
                width={48}
                height={48}
                loading="eager"
                className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
              />
              <div>
                <p className="font-medium text-ink">Naman Agarwal</p>
                <p className="text-sm text-ink-secondary">CEO, Stratwings</p>
              </div>
            </div>
          </div>

          <div className="mt-8 w-full">
            <Booker />
          </div>
        </div>
      </section>
    </GsapPageReveal>
  );
}
