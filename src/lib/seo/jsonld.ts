import { SITE_CONFIG } from "@data/site";
import { SERVICES } from "@data/services";
import { TEAM_MEMBERS } from "@data/team";
import type { JournalPost } from "@/lib/cms/journal";
import type { FaqEntry } from "@/components/shared/FaqAccordion";
import type { VideoAsset } from "@/types/common";
import { getSiteUrl } from "@/lib/utils";

/** Byline used when a post is published by the agency rather than a named writer. */
const STRATWINGS_TEAM_AUTHOR = "Stratwings Team";

function resolveAbsoluteUrl(urlOrPath: string, siteUrl: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${siteUrl}${urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`}`;
}

function toIsoDuration(duration?: string): string | undefined {
  if (!duration) return undefined;
  const parts = duration.split(":").map((n) => Number.parseInt(n, 10));
  if (parts.some(Number.isNaN)) return undefined;
  if (parts.length === 2) {
    const [m, s] = parts;
    return `PT${m > 0 ? `${m}M` : ""}${s}S`;
  }
  if (parts.length === 3) {
    const [h, m, s] = parts;
    return `PT${h > 0 ? `${h}H` : ""}${m > 0 ? `${m}M` : ""}${s}S`;
  }
  return undefined;
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_CONFIG.name,
    alternateName: `${SITE_CONFIG.name} ${SITE_CONFIG.descriptor}`,
    url: siteUrl,
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    creator: {
      "@type": "Organization",
      "@id": "https://digitalgrove.in/#organization",
      name: "Digital Grove",
      url: "https://digitalgrove.in/",
    },
    significantLink: [
      `${siteUrl}/work`,
      `${siteUrl}/work/videos`,
      `${siteUrl}/services`,
      `${siteUrl}/about`,
      `${siteUrl}/llms.txt`,
    ],
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const founders = TEAM_MEMBERS.filter(
    (m) => ["Founder", "Co-Founder", "CEO", "CTO"].includes(m.role)
  ).map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
    worksFor: { "@id": `${siteUrl}/#organization` },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/apple-icon.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/opengraph-image`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    description: SITE_CONFIG.description,
    foundingDate: String(SITE_CONFIG.foundedYear),
    founder: founders,
    slogan: "Digital marketing and films for brands ready to soar.",
    knowsAbout: [
      "Digital Marketing",
      ...SERVICES.map((service) => service.title),
      "Local SEO",
      "Google Ads",
      "Facebook & Instagram Ads",
      "Instagram Reels Production",
      "Brand Film Production",
      "3D CGI Advertising",
    ],
    areaServed: ["Siliguri", "North Bengal", "Kolkata", "India"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phoneRaw,
      email: SITE_CONFIG.email,
      contactType: "customer service",
      areaServed: "IN",
    },
    sameAs: SITE_CONFIG.socials
      .filter((s) => s.platform !== "whatsapp")
      .map((s) => s.href),
  };
}

export function buildLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return SITE_CONFIG.offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#${office.id}-studio`,
    name: `${SITE_CONFIG.name} (${office.label})`,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    description: SITE_CONFIG.description,
    priceRange: "₹₹",
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    parentOrganization: {
      "@id": `${siteUrl}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${office.addressLine1}, ${office.addressLine2}`,
      addressLocality: office.city,
      addressRegion: "West Bengal",
      postalCode: "734001",
      addressCountry: "IN",
    },
    hasMap: office.mapsQueryUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SITE_CONFIG.openingHours.days,
      opens: SITE_CONFIG.openingHours.opens,
      closes: SITE_CONFIG.openingHours.closes,
    },
    areaServed: ["Siliguri", "North Bengal", "Kolkata", "India"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Stratwings Digital Marketing Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${siteUrl}/services/${service.slug}`,
        },
      })),
    },
  }));
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildVideoObjectJsonLd({
  video,
  description,
  uploadDate = "2026-11-01T00:00:00+05:30",
  pagePath,
}: {
  video: VideoAsset;
  description: string;
  uploadDate?: string;
  pagePath?: string;
}) {
  const siteUrl = getSiteUrl();
  const duration = toIsoDuration(video.duration);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description,
    thumbnailUrl: [resolveAbsoluteUrl(video.poster.src, siteUrl)],
    contentUrl: resolveAbsoluteUrl(video.url, siteUrl),
    uploadDate,
    ...(duration ? { duration } : {}),
    ...(pagePath
      ? { embedUrl: resolveAbsoluteUrl(pagePath, siteUrl) }
      : {}),
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildServiceJsonLd({
  slug,
  name,
  serviceType,
  description,
  startingPriceLabel,
}: {
  slug: string;
  name: string;
  serviceType: string;
  description: string;
  startingPriceLabel: string;
}) {
  const siteUrl = getSiteUrl();
  const startingPrice = Number(startingPriceLabel.match(/₹([\d,]+)/)?.[1]?.replace(/,/g, ""));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${siteUrl}/services/${slug}`,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    ...(startingPrice > 0
      ? {
          offers: {
            "@type": "Offer",
            url: `${siteUrl}/services/${slug}`,
            description: startingPriceLabel,
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: startingPrice,
              priceCurrency: "INR",
            },
          },
        }
      : {}),
    areaServed: ["Siliguri", "North Bengal", "Kolkata", "India"],
  };
}

export function buildWebPageJsonLd({
  type,
  name,
  description,
  path,
}: {
  type: "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}/#webpage`,
    name,
    description,
    url,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildArticleJsonLd(post: JournalPost) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: "en-IN",
    articleSection: post.category,
    author:
      post.author === STRATWINGS_TEAM_AUTHOR
        ? { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: SITE_CONFIG.name, url: siteUrl }
        : { "@type": "Person", name: post.author, jobTitle: post.authorRole },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntityOfPage: `${siteUrl}/journal/${post.slug}`,
    image: [`${siteUrl}${post.coverImage.src}`],
  };
}

export function buildFaqPageJsonLd(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

