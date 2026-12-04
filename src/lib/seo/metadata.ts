import type { Metadata } from "next";
import { SITE_CONFIG } from "@data/site";
import { getSiteUrl } from "@/lib/utils";

interface CreateMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_CONFIG.name,
      url: canonicalUrl,
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
    },
  };
}

