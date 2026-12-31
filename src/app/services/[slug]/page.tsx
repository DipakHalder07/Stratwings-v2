import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CLIENT_LOGOS } from "@data/home";
import { WEBSITE_PORTFOLIO } from "@data/portfolios";
import { getAllClients } from "@/lib/cms/clients";
import { getServiceBySlug, getServiceSlugs } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildServiceJsonLd,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/shared/JsonLd";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { CaseStudyBanner } from "@/components/work/CaseStudyBanner";
import { WebsitePortfolioView } from "@/components/work/WebsitePortfolioView";
import { TechStackGrid } from "@/components/services/TechStackGrid";
import {
  SolutionsAccordion,
  type SolutionAccordionItem,
} from "@/components/services/SolutionsAccordion";
import type { ClientLogoItem } from "@/types/home";
import type { ServiceDetail } from "@/types/service";
import { cn, formatHeadline } from "@/lib/utils";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const SOLUTION_DISPLAY_META: Record<
  string,
  {
    intro: string;
    capabilities: SolutionAccordionItem[];
  }
> = {
  "social-media-marketing": {
    intro:
      "Our Strategists, Designers, Video Editors and Producers provide you with holistic solutions to grow your digital presence and achieve your business goals through both day-to-day content and integrated flagship campaigns.",
    capabilities: [
      {
        id: "smm",
        title: "Social Media Management",
        description:
          "We go beyond likes and vanity impressions to build insight-driven, sustainable content engines that spark real community conversation and recurring bookings across Instagram, YouTube Shorts, and LinkedIn.",
      },
      {
        id: "copy",
        title: "Original Content and Copywriting",
        description:
          "Campaign hooks, carousel storytelling, reel scripts, and multi-platform voice systems crafted to sound distinctly human, own category culture, and drive saves and shares.",
      },
      {
        id: "design",
        title: "Graphic Design, Iconography and Illustrations",
        description:
          "Custom visual identities, editorial grid systems, packaging assets, and modular social kits tailored to make your brand unmistakable across mobile feeds and hospitality properties.",
      },
      {
        id: "reels",
        title: "Video Editing and Animation",
        description:
          "High-retention vertical Reels, kinetic motion typography, sound-synced cuts, and 48-hour post-production turnarounds engineered for watch-through completion.",
      },
      {
        id: "film",
        title: "Film Production, AVs and Product Photography",
        description:
          "End-to-end on-location cinematography, hotel property tours, tabletop food & nightlife shoots, and fashion lookbooks produced in-house across Siliguri, North Bengal, and Kolkata.",
      },
      {
        id: "planning",
        title: "Campaign Planning",
        description:
          "Seasonal property calendars, festive staycation pushes, VIP table drops, and full-funnel launch roadmaps aligned directly with revenue targets and peak booking windows.",
      },
      {
        id: "creators",
        title: "Creator Partnerships & ORM",
        description:
          "Hyperlocal creator seeding, niche hospitality reviewers, Google review velocity playbooks, and real-time community response workflows that strengthen brand trust.",
      },
      {
        id: "ooh",
        title: "Print, OOH, Event Collateral",
        description:
          "Menu suites, bridal packaging, table tents, launch backdrops, and offline event branding that mirror your digital aesthetic seamlessly at every physical touchpoint.",
      },
      {
        id: "rebrand",
        title: "New Brand Launch and Rebranding",
        description:
          "From naming, tone-of-voice, and logo craft to go-to-market content sprints, launching memorable modern brands from zero to market leadership.",
      },
    ],
  },
  "website-design-development": {
    intro:
      "Our UI/UX Architects, Full-Stack Engineers, and CRO Specialists build high-speed digital flagships, custom Next.js experiences, and seamless commerce stacks built to convert traffic effortlessly.",
    capabilities: [
      {
        id: "ux",
        title: "UX Architecture & Interactive Prototyping",
        description:
          "User-flow mapping, responsive Figma component systems, and booking/checkout friction removal before engineering begins.",
      },
      {
        id: "nextjs",
        title: "Website Design & Next.js Builds",
        description:
          "Strict TypeScript, App Router, sub-second page transitions, and 90+ Lighthouse Core Web Vitals engineered for organic visibility and reliability.",
      },
      {
        id: "shopify",
        title: "Shopify & Headless Storefronts",
        description:
          "High-converting D2C product pages, bundle flows, WhatsApp cart recovery, and regional payment integrations built to scale order volume.",
      },
      {
        id: "crm",
        title: "Direct Booking, CRM & WhatsApp Integrations",
        description:
          "Frictionless inquiry forms, automated table reservation triggers, and zero-commission direct hotel booking handoffs.",
      },
      {
        id: "schema",
        title: "Technical SEO & Structured Data",
        description:
          "Semantic markup, JSON-LD breadcrumbs, automated OpenGraph cards, and clean URL governance baked directly into the build.",
      },
    ],
  },
  "paid-ads-ppc": {
    intro:
      "Drive predictable bookings, footfall, and qualified pipeline through strategic, audience-aligned ad placement across Meta, Google Search, YouTube, and local discovery surfaces.",
    capabilities: [
      {
        id: "meta",
        title: "Meta Ads & High-Velocity Creative Testing",
        description:
          "Systematic 3-second hook testing across Reels, Stories, and carousels paired with local geofencing around high-intent neighbourhoods.",
      },
      {
        id: "google",
        title: "Google Search & Performance Max",
        description:
          "Capture active high-intent queries across Siliguri, East India, and pan-India while defending branded search from OTA aggregators.",
      },
      {
        id: "capi",
        title: "Server-Side CAPI & Conversion Tracking",
        description:
          "Clean GTM, GA4, and Meta Conversions API event pipelines tying ad spend directly to verified phone calls, WhatsApp leads, and bookings.",
      },
      {
        id: "cro",
        title: "Landing Page & Offer Optimization",
        description:
          "Dedicated offer funnels, seasonal festive hooks, and continuous split testing so every media rupee compounds.",
      },
    ],
  },
};

/** Search-focused page titles, kept under 60 characters with the brand suffix. */
const SERVICE_SEO_TITLES: Record<string, string> = {
  "social-media-marketing": "Social Media Marketing Agency in Siliguri",
  "website-design-development": "Website Design & Development in Siliguri",
  seo: "SEO Services in Siliguri",
  "paid-ads-ppc": "Google & Meta Ads Agency in Siliguri",
  "branding-identity": "Branding & Logo Design in Siliguri",
  "content-marketing": "Content Marketing & Video in Siliguri",
  "email-marketing-automation": "Email & WhatsApp Marketing in Siliguri",
  "analytics-reporting": "Analytics & Reporting Setup in Siliguri",
};

const LOGO_TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "object-contain brightness-0 opacity-75 dark:invert dark:opacity-90",
  "gold-png": "object-contain brightness-0 opacity-75 dark:invert dark:opacity-90",
  "white-png": "object-contain brightness-0 opacity-80 dark:invert dark:opacity-90",
  "paper-jpg": "object-contain mix-blend-multiply grayscale contrast-150 opacity-85 dark:mix-blend-screen dark:invert dark:opacity-90",
  "dark-badge": "object-contain grayscale opacity-85 rounded-md",
};

/** Per-logo optical boxes so tall crests and wide wordmarks share equal visual weight. */
const SHOWCASE_LOGO_BOX: Record<string, string> = {
  tanishq: "h-[68px] w-[112px] sm:h-[78px] sm:w-[128px]",
  "grand-casa": "h-[74px] w-[122px] sm:h-[86px] sm:w-[140px]",
  specsbunker: "h-[58px] w-[118px] sm:h-[66px] sm:w-[136px]",
  nouri: "h-[38px] w-[114px] sm:h-[44px] sm:w-[132px]",
  summit: "h-[50px] w-[124px] sm:h-[58px] sm:w-[146px]",
  "shree-shyam-sweets": "h-[76px] w-[76px] sm:h-[88px] sm:w-[88px]",
  "gokul-fresh": "h-[72px] w-[76px] sm:h-[84px] sm:w-[88px]",
  "cosmos-preschool": "h-[54px] w-[122px] sm:h-[64px] sm:w-[144px]",
  "hirs-siliguri": "h-[50px] w-[126px] sm:h-[58px] sm:w-[148px]",
};

function buildFallbackCapabilities(service: ServiceDetail): SolutionAccordionItem[] {
  const fromDeliverables: SolutionAccordionItem[] = service.deliverables.map((item, idx) => ({
    id: `deliv-${idx}`,
    title: item,
    description:
      service.processSteps[idx]?.description ??
      `${service.shortSummary} Delivered inside every ${service.title.toLowerCase()} sprint with transparent weekly attribution.`,
  }));

  const fromFaqs: SolutionAccordionItem[] = service.faqs.map((faq, idx) => ({
    id: `faq-${idx}`,
    title: faq.question,
    description: faq.answer,
  }));

  return [...fromDeliverables, ...fromFaqs];
}

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "Requested Stratwings service could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: SERVICE_SEO_TITLES[service.slug] ?? `${service.title} in Siliguri`,
    description: `${service.shortSummary} ${service.startingPriceLabel}.`,
    path: `/services/${service.slug}`,
  });
}

function ServiceSkeleton() {
  return (
    <div className="bg-white py-12">
      <div className="container-editorial grid gap-10 sm:grid-cols-2">
        <div className="space-y-5">
          <div className="h-12 w-72 rounded bg-[#e6e5e5]" />
          <div className="h-24 w-full rounded bg-[#e6e5e5]" />
        </div>
        <div className="space-y-4">
          <div className="h-12 w-full rounded bg-[#e6e5e5]" />
          <div className="h-12 w-full rounded bg-[#e6e5e5]" />
          <div className="h-12 w-full rounded bg-[#e6e5e5]" />
        </div>
      </div>
    </div>
  );
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const [service, allClients] = await Promise.all([
    getServiceBySlug(slug),
    getAllClients(),
  ]);

  if (!service) {
    notFound();
  }

  const solutionMeta = SOLUTION_DISPLAY_META[service.slug];
  const displayHeadline = service.title;
  const displayIntro = solutionMeta?.intro ?? service.overview;
  const accordionItems = solutionMeta?.capabilities ?? buildFallbackCapabilities(service);

  const isWebsiteService = service.slug === "website-design-development";
  const showcaseLogos = CLIENT_LOGOS.filter((l) => l.id !== "istana").slice(0, 9);

  // Order matching/related clients first, keeping complete 3-column rows matching live reference
  const related = [
    ...allClients.filter(
      (c) => service.relatedClientSlugs.includes(c.slug) || c.services.includes(service.slug)
    ),
    ...allClients.filter(
      (c) => !service.relatedClientSlugs.includes(c.slug) && !c.services.includes(service.slug)
    ),
  ].slice(0, 3);

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: displayHeadline, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          slug: service.slug,
          name: displayHeadline,
          serviceType: service.title,
          description: displayIntro,
          startingPriceLabel: service.startingPriceLabel,
        })}
      />
      {service.faqs.length > 0 ? <JsonLd data={buildFaqPageJsonLd(service.faqs)} /> : null}

      {/* 1. Split Hero: Sticky Left Title + 3x3 Monochrome Logos | Right Hairline Capability Accordion */}
      <section className="relative z-[1] bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16">
        <div className="container-editorial flex flex-col gap-10 sm:flex-row sm:gap-12 lg:gap-16">
          {/* Left Sticky Intro & Client Logo Grid */}
        <div className="w-full sm:w-1/2">
          <div className="sm:sticky sm:top-20">
            <h1 className="type-hero capitalize text-ink">
              {displayHeadline}
            </h1>

            <p data-gsap-hero-fade className="mt-5 whitespace-pre-line text-base leading-[1.2] text-black sm:leading-[1.6] xl:mr-[60px] xl:text-[18px]">
              {displayIntro}
            </p>

            <div data-gsap-hairline aria-hidden="true" className="mt-5 h-0.5 w-[24%] bg-ink" />

            <p data-gsap-reveal className="mt-5 text-[18px] font-medium leading-[1.2] text-ink sm:leading-[1.4]">
              {isWebsiteService
                ? "Technologies & languages we build with"
                : "Proud to work with leading brands across India"}
            </p>

            {isWebsiteService ? (
              <TechStackGrid />
            ) : (
              <ul data-gsap-children className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {showcaseLogos.map((logo) => (
                  <li
                    key={logo.id}
                    className="flex min-h-[88px] items-center justify-center sm:min-h-[108px]"
                  >
                    <span
                      className={cn(
                        "relative flex items-center justify-center",
                        SHOWCASE_LOGO_BOX[logo.id] ?? "h-14 w-3/4 sm:h-16 sm:w-4/5"
                      )}
                    >
                      {logo.logoSrc ? (
                        <Image
                          src={logo.logoSrc}
                          alt={logo.name}
                          fill
                          loading="eager"
                          sizes="(min-width: 640px) 160px, 130px"
                          className={LOGO_TONE_CLASSES[logo.logoTone]}
                        />
                      ) : (
                        <span className="text-sm font-bold tracking-tight text-black/65">
                          {logo.name}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Interactive Hairline Accordion */}
        <div className="w-full sm:w-1/2">
          <SolutionsAccordion items={accordionItems} />
        </div>
        </div>
      </section>

      {/* 2. Website & Tech Showcase (for Website Design & Development) or Related Case Studies */}
      {isWebsiteService ? (
        <section aria-labelledby="website-tech-work" className="relative z-[1] bg-white pt-10 sm:pt-14">
          <div className="container-editorial flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="website-tech-work" data-gsap-split className="type-display-2 text-ink">
                Websites &amp; tech case studies
              </h2>
              <p className="mt-2 text-[15px] text-ink-secondary">
                Live Next.js, Shopify, and custom commerce builds shipped by our engineering team.
              </p>
            </div>
            <Link
              href="/work/websites"
              className="inline-flex shrink-0 items-center gap-2 border-b border-black/45 pb-1 font-display text-sm font-medium text-ink hover:border-black dark:border-white/45 dark:hover:border-white"
            >
              <span>All Website Builds</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <WebsitePortfolioView items={WEBSITE_PORTFOLIO} />
        </section>
      ) : related.length > 0 ? (
        <section aria-labelledby="related-work" className="relative z-[1] bg-white py-12 sm:py-16">
          <div className="container-editorial">
          <h2 id="related-work" className="sr-only">
            Related case studies
          </h2>
          <ul data-gsap-children className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((client, idx) => (
              <li key={client.slug} className="sm:px-[5px] sm:py-2.5">
                <Link
                  href={`/work/${client.slug}`}
                  data-cursor-text="View Case Study"
                  className="block text-black"
                >
                  <CaseStudyBanner
                    client={client}
                    priority={idx < 3}
                  />
                  <p className="mt-2.5 text-sm font-bold leading-[1.2] text-black sm:text-base sm:leading-[1.6]">
                    {client.name}
                  </p>
                  <h3 className="py-2.5 text-base font-normal leading-[1.2] text-black sm:leading-[1.4] min-[1440px]:pb-0">
                    {formatHeadline(client.headlineResult, client.name)}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </section>
      ) : null}
    </GsapPageReveal>
  );
}

export default function ServiceDetailPage(props: ServicePageProps) {
  return (
    <Suspense fallback={<ServiceSkeleton />}>
      <ServiceDetailContent {...props} />
    </Suspense>
  );
}
