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
import { BannerSkeleton, SkeletonBlock, SkeletonSurface, SkeletonText } from "@/components/shared/Skeleton";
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
      "Look like the brand people already talk about. Strategists, designers, filmmakers and editors, one social media and branding team in Siliguri.",
    capabilities: [
      {
        id: "brand-strategy",
        title: "Brand Strategy & Positioning",
        description:
          "We work out what makes you different, then say it in a way people remember.",
      },
      {
        id: "smm",
        title: "Social Media Management",
        description:
          "Posts people send to the group chat, replies that sound human and a plan behind both. Instagram, YouTube Shorts and LinkedIn.",
      },
      {
        id: "copy",
        title: "Original Content & Copywriting",
        description:
          "Hooks, scripts, captions and carousels that sound like a person wrote them. Because one did.",
      },
      {
        id: "design",
        title: "Visual Identity, Packaging & Graphic Design",
        description:
          "Logos, fonts, packaging and social kits, so people know it's you before they read the name.",
      },
      {
        id: "reels",
        title: "Reels Production, Editing & 3D Motion",
        description:
          "You get three seconds. We use all of them: Reels, motion graphics, 3D CGI and cuts that hit the beat.",
      },
      {
        id: "film",
        title: "Commercial Films & Product Photography",
        description:
          "Hotel tours, jewellery films and food shoots that should come with a hunger warning. Shot in-house across Siliguri, North Bengal and Kolkata.",
      },
      {
        id: "planning",
        title: "Campaign Planning & Festive Launches",
        description:
          "Pujo, Diwali, wedding season, opening day. We plan early, so you're not the brand posting late.",
      },
      {
        id: "creators",
        title: "Creator Partnerships & Reputation Management",
        description:
          "The right local creators, more Google reviews and someone always watching the comments.",
      },
      {
        id: "rebrand",
        title: "New Brand Launch & Rebranding",
        description:
          "New name, new look, new launch film. Or the same you, with a much better haircut.",
      },
    ],
  },
  "website-design-development": {
    headline: "Tech Solutions",
    intro:
      "Your website never takes a Sunday off. We design and build fast Next.js sites, Shopify stores and WhatsApp booking flows that turn visitors into enquiries.",
    capabilities: [
      {
        id: "ux",
        title: "UX Architecture & Interactive Prototyping",
        description:
          "We plan every screen in Figma and remove the annoying bits before writing any code.",
      },
      {
        id: "nextjs",
        title: "Custom Website Design & Next.js Engineering",
        description:
          "Custom sites on Next.js and React, tuned for 90+ Core Web Vitals. Quick for people, clear for Google.",
      },
      {
        id: "shopify",
        title: "Shopify & Headless E-Commerce Storefronts",
        description:
          "Product pages that answer the question, a checkout that isn't a maze and WhatsApp nudges for forgotten carts.",
      },
      {
        id: "crm",
        title: "Direct Booking, CRM & WhatsApp Integrations",
        description:
          "Forms, calendars, hotel booking engines and WhatsApp, all talking to each other. Direct bookings, zero commission.",
      },
      {
        id: "schema",
        title: "Technical SEO & Structured Data",
        description:
          "The behind-the-scenes work that helps Google understand you: clean code, schema, sitemaps and local search setup.",
      },
      {
        id: "care",
        title: "Speed Optimization, Hosting & Ongoing Support",
        description:
          "Hosting, speed, uptime checks and updates. We don't launch and vanish.",
      },
    ],
  },
  "paid-ads-ppc": {
    headline: "Media Solutions",
    intro:
      "Every rupee gets a job. We run Meta, Google and YouTube ads, test new creative fast and show you exactly what came back.",
    capabilities: [
      {
        id: "meta",
        title: "Meta Ads & High-Velocity Creative Testing",
        description:
          "We test hooks and offers on Reels, Stories and Feeds, then aim the winners at the neighbourhoods that matter.",
      },
      {
        id: "google",
        title: "Google Search, Shopping & Performance Max",
        description:
          "Be there when someone searches for what you sell, in Siliguri, North Bengal, Kolkata or anywhere in India. And don't let aggregators steal your name.",
      },
      {
        id: "youtube",
        title: "YouTube & Short-Form Video Campaigns",
        description:
          "Ads people don't rush to skip, cut from films we shoot ourselves.",
      },
      {
        id: "local",
        title: "Local Discovery & Footfall Campaigns",
        description:
          "Maps, call and click-to-WhatsApp ads that get people off the phone and through your door.",
      },
      {
        id: "capi",
        title: "Server-Side CAPI, GA4 & Conversion Tracking",
        description:
          "GA4, Tag Manager and Meta Conversions API, set up so every call, chat, form and booking points back to the ad that earned it.",
      },
      {
        id: "cro",
        title: "Landing Page & Funnel Optimization",
        description:
          "One page, one offer, one clear button. Every week, budget moves to what's working.",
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
      `${service.shortSummary}`,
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
    description: service.shortSummary,
    path: `/services/${service.slug}`,
  });
}

function ServiceSkeleton() {
  return (
    <SkeletonSurface className="bg-white">
      <div className="pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16">
        <div className="container-editorial flex flex-col gap-10 sm:flex-row sm:gap-12 lg:gap-16">
          <div className="w-full sm:w-1/2">
            <SkeletonText chars={15} className="type-hero" />
            <SkeletonText
              chars={175}
              className="mt-5 text-base leading-[1.2] sm:leading-[1.6] xl:mr-[60px] xl:text-[18px]"
            />
            <SkeletonBlock className="mt-5 h-0.5 w-[24%]" />
            <SkeletonText chars={20} className="mt-5 text-[18px] leading-[1.2] sm:leading-[1.4]" />
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: 9 }, (_, idx) => (
                <div key={idx} className="flex min-h-[88px] items-center justify-center sm:min-h-[108px]">
                  <SkeletonBlock className="h-14 w-3/4 rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full sm:w-1/2">
            <div className="mx-auto max-w-3xl pt-8 sm:pt-0 sm:pb-12 xl:py-0">
              {[30, 24, 34, 27, 32, 25].map((chars, idx) => (
                <div
                  key={chars}
                  className={cn(
                    "flex items-center justify-between gap-6 py-4 md:py-5",
                    idx > 0 && "border-t border-line"
                  )}
                >
                  <SkeletonText
                    chars={chars}
                    className="font-display text-[17px] leading-[1.3] tracking-[-0.015em] md:text-[18px]"
                  />
                  <SkeletonBlock className="size-7 shrink-0 rounded-full md:size-8" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 sm:py-16">
        <div className="container-editorial">
          <SkeletonText chars={26} className="type-display-2 mb-8" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[0, 1, 2].map((card) => (
              <div key={card}>
                <BannerSkeleton />
                <SkeletonText chars={14} className="mt-3 font-display text-sm leading-[1.3] sm:text-base" />
                <SkeletonText chars={42} className="mt-1 text-[15px] leading-[1.45]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonSurface>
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
                ? "What we build with"
                : isMediaService
                  ? "Where we run your ads and track them"
                  : "Brands that trust us"}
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
                Websites we&apos;ve built
              </h2>
              <p className="mt-2 text-[15px] text-ink-secondary">
                Real sites, live right now. Go on, click around.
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
                {isMediaService ? "Case studies, not promises" : "Case studies, not promises"}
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
