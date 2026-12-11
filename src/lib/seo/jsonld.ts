import { SITE_CONFIG } from "@data/site";
import type { JournalPost } from "@/lib/cms/journal";
import type { FaqEntry } from "@/components/shared/FaqAccordion";
import { getSiteUrl } from "@/lib/utils";

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: siteUrl,
    logo: `${siteUrl}/opengraph-image`,
    image: `${siteUrl}/opengraph-image`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    description: SITE_CONFIG.description,
    foundingDate: String(SITE_CONFIG.foundedYear),
    sameAs: SITE_CONFIG.socials
      .filter((s) => s.platform !== "whatsapp")
      .map((s) => s.href),
  };
}

export function buildLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return SITE_CONFIG.offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.name} (${office.label})`,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    description: SITE_CONFIG.description,
    priceRange: "₹₹",
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${office.addressLine1}, ${office.addressLine2}`,
      addressLocality: office.city,
      addressRegion: "West Bengal",
      postalCode: "734001",
      addressCountry: "IN",
    },
    areaServed: ["Siliguri", "North Bengal", "Kolkata", "India"],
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

export function buildArticleJsonLd(post: JournalPost) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: siteUrl,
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

