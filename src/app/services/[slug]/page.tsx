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
import { MediaStackGrid } from "@/components/services/MediaStackGrid";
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
    headline: string;
    intro: string;
    capabilities: SolutionAccordionItem[];
  }
> = {
  "social-media-marketing": {
    headline: "Brand Solutions",
    intro:
      "Our strategists, art directors, filmmakers, and editors build distinctive brand worlds that command attention — combining positioning, visual identity, always-on social media, and flagship commercial films under one roof in Siliguri.",
    capabilities: [
      {
        id: "brand-strategy",
        title: "Brand Strategy & Positioning",
        description:
          "Category research, audience insight, messaging architecture, and sharp market positioning that separate your brand from every lookalike competitor.",
      },
      {
        id: "smm",
        title: "Social Media Management",
        description:
          "We go beyond vanity impressions to build insight-driven content engines that spark real community conversation, profile visits, and recurring bookings across Instagram, YouTube Shorts, and LinkedIn.",
      },
      {
        id: "copy",
        title: "Original Content & Copywriting",
        description:
          "Campaign hooks, carousel storytelling, reel scripts, and multi-platform voice systems crafted to sound distinctly human and drive saves and shares.",
      },
      {
        id: "design",
        title: "Visual Identity, Packaging & Graphic Design",
        description:
          "Logo systems, typography guidelines, packaging suites, and modular social kits tailored to make your brand unmistakable online and across physical touchpoints.",
      },
      {
        id: "reels",
        title: "Reels Production, Editing & 3D Motion",
        description:
          "High-retention vertical Reels, kinetic motion graphics, 3D CGI visual hooks, and sound-synced cuts engineered for watch-through completion.",
      },
      {
        id: "film",
        title: "Commercial Films & Product Photography",
        description:
          "End-to-end on-location cinematography, hotel property tours, bridal & jewellery films, and tabletop food shoots produced in-house across Siliguri, North Bengal, and Kolkata.",
      },
      {
        id: "planning",
        title: "Campaign Planning & Festive Launches",
        description:
          "Seasonal brand calendars, festive pushes, store openings, and full-funnel launch roadmaps aligned directly with revenue targets and peak booking windows.",
      },
      {
        id: "creators",
        title: "Creator Partnerships & Reputation Management",
        description:
          "Hyperlocal creator seeding, niche hospitality reviewers, Google review velocity playbooks, and active community management that compound brand trust.",
      },
      {
        id: "rebrand",
        title: "New Brand Launch & Rebranding",
        description:
          "From naming, tone-of-voice, and logo craft to go-to-market launch films — taking ambitious brands from zero to category leadership.",
      },
    ],
  },
  "website-design-development": {
    headline: "Tech Solutions",
    intro:
      "Our UI/UX designers, full-stack engineers, and conversion specialists architect fast Next.js websites, scalable Shopify stores, and custom booking/WhatsApp workflows engineered to turn traffic into measurable enquiries.",
    capabilities: [
      {
        id: "ux",
        title: "UX Architecture & Interactive Prototyping",
        description:
          "Information architecture, responsive Figma design systems, and booking or checkout friction removal before a single line of production code is written.",
      },
      {
        id: "nextjs",
        title: "Custom Website Design & Next.js Engineering",
        description:
          "Strict TypeScript, React 19, Next.js App Router, fluid interactions, and 90+ Core Web Vitals engineered for organic visibility and reliability.",
      },
      {
        id: "shopify",
        title: "Shopify & Headless E-Commerce Storefronts",
        description:
          "High-converting D2C product pages, bundle flows, regional checkout optimization, and WhatsApp cart recovery built to scale order volume.",
      },
      {
        id: "crm",
        title: "Direct Booking, CRM & WhatsApp Integrations",
        description:
          "Frictionless lead forms, Cal.com & hotel booking engine handoffs, automated WhatsApp Business triggers, and zero-commission direct reservations.",
      },
      {
        id: "schema",
        title: "Technical SEO & Structured Data",
        description:
          "Semantic HTML, JSON-LD rich schema, automated OpenGraph previews, sitemap governance, and local search architecture baked directly into the build.",
      },
      {
        id: "care",
        title: "Speed Optimization, Hosting & Ongoing Support",
        description:
          "Vercel edge deployments, asset compression, uptime monitoring, and continuous landing page iterations as your campaigns evolve.",
      },
    ],
  },
  "paid-ads-ppc": {
    headline: "Media Solutions",
    intro:
      "Drive predictable leads, bookings, and store footfall through full-funnel media buying across Meta, Google Search, and YouTube — backed by rapid creative testing, server-side tracking, and clear ROAS reporting.",
    capabilities: [
      {
        id: "meta",
        title: "Meta Ads & High-Velocity Creative Testing",
        description:
          "Systematic 3-second hook and offer testing across Instagram Reels, Stories, and Feeds paired with hyperlocal radius targeting around high-intent neighbourhoods.",
      },
      {
        id: "google",
        title: "Google Search, Shopping & Performance Max",
        description:
          "Capture active high-intent buyer searches across Siliguri, North Bengal, Kolkata, and pan-India while defending branded demand from aggregator platforms.",
      },
      {
        id: "youtube",
        title: "YouTube & Short-Form Video Campaigns",
        description:
          "Skippable in-stream, Shorts, and remarketing video funnels built from our in-house commercial films to drive top-of-mind awareness and conversions.",
      },
      {
        id: "local",
        title: "Local Discovery & Footfall Campaigns",
        description:
          "Google Maps, store-visit, call-only, and click-to-WhatsApp ad funnels designed for restaurants, hotels, retail showrooms, schools, and clinics.",
      },
      {
        id: "capi",
        title: "Server-Side CAPI, GA4 & Conversion Tracking",
        description:
          "Clean Google Tag Manager, GA4, and Meta Conversions API pipelines tying every ad rupee directly to verified calls, WhatsApp chats, forms, and bookings.",
      },
      {
        id: "cro",
        title: "Landing Page & Funnel Optimization",
        description:
          "Dedicated offer pages, seasonal campaign angles, and weekly budget reallocation so winning creatives scale while wasted spend is cut immediately.",
      },
    ],
  },
};

/** Search-focused page titles, kept under 60 characters with the brand suffix. */
const SERVICE_SEO_TITLES: Record<string, string> = {
  "social-media-marketing": "Brand Solutions & Social Media Agency in Siliguri",
  "website-design-development": "Tech Solutions & Website Development in Siliguri",
  seo: "SEO Services in Siliguri",
  "paid-ads-ppc": "Media Solutions & Paid Ads Agency in Siliguri",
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
  const displayHeadline = solutionMeta?.headline ?? service.title;
  const displayIntro = solutionMeta?.intro ?? service.overview;
  const accordionItems = solutionMeta?.capabilities ?? buildFallbackCapabilities(service);

  const isWebsiteService = service.slug === "website-design-development";
  const isMediaService = service.slug === "paid-ads-ppc";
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
                : isMediaService
                  ? "Ad platforms & attribution tools we run on"
                  : "Proud to work with leading brands across India"}
            </p>

            {isWebsiteService ? (
              <TechStackGrid />
            ) : isMediaService ? (
              <MediaStackGrid />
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
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-work" data-gsap-split className="type-display-2 text-ink">
                {isMediaService ? "Growth & media case studies" : "Brand & campaign case studies"}
              </h2>
              <Link
                href="/work?type=casestudy"
                className="inline-flex shrink-0 items-center gap-2 border-b border-black/45 pb-1 font-display text-sm font-medium text-ink hover:border-black dark:border-white/45 dark:hover:border-white"
              >
                <span>All Case Studies</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
            <ul data-gsap-children className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((client, idx) => (
                <li key={client.slug}>
                  <Link
                    href={`/work/${client.slug}`}
                    data-cursor-text="View Case Study"
                    className="block text-ink"
                  >
                    <CaseStudyBanner
                      client={client}
                      priority={idx < 3}
                    />
                    <p className="mt-3 font-display text-sm font-medium leading-[1.3] text-ink sm:text-base">
                      {client.name}
                    </p>
                    <h3 className="mt-1 text-[15px] font-normal leading-[1.45] text-ink-secondary">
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
