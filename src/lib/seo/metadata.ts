import type { Metadata } from "next";
import { SITE_CONFIG } from "@data/site";
import { getSiteUrl } from "@/lib/utils";

interface CreateMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogImagePath?: string;
}

/** Ensures meta descriptions remain crisp and untruncated in Google SERPs (<= 158 chars). */
function fitMetaDescription(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\-–]+$/, "").trim()}…`;
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogImagePath = "/opengraph-image",
}: CreateMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const safeDescription = fitMetaDescription(description);
  const ogImages = [
    {
      url: ogImagePath,
      width: 1200,
      height: 630,
      alt: `${title} | ${SITE_CONFIG.name}`,
    },
  ];

  return {
    title,
    description: safeDescription,
    alternates: {
      canonical: canonicalUrl,
      types: {
        "text/markdown": [
          { url: `${siteUrl}/llms.txt`, title: "Stratwings LLM Summary (llms.txt)" },
          { url: `${siteUrl}/llms-full.txt`, title: "Stratwings Full AI Context (llms-full.txt)" },
        ],
      },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_CONFIG.name,
      url: canonicalUrl,
      title: `${title} | ${SITE_CONFIG.name}`,
      description: safeDescription,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description: safeDescription,
      images: [ogImagePath],
    },
  };
}

