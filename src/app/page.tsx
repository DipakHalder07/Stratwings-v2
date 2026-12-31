import type { Metadata } from "next";
import { SITE_CONFIG } from "@data/site";
import { getFeaturedReels } from "@/lib/cms/clients";
import { getHomePageData } from "@/lib/cms/home";
import { getSiteUrl } from "@/lib/utils";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildVideoObjectJsonLd } from "@/lib/seo/jsonld";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ReelsShowcaseSection } from "@/components/home/ReelsShowcaseSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { MonthlySpotlightSection } from "@/components/home/MonthlySpotlightSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TeamMindsSection } from "@/components/shared/TeamMindsSection";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_CONFIG.descriptor} | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": [
        { url: `${siteUrl}/llms.txt`, title: "Stratwings LLM Summary (llms.txt)" },
        { url: `${siteUrl}/llms-full.txt`, title: "Stratwings Full AI Context (llms-full.txt)" },
      ],
    },
  },
  robots: {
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
    title: `${SITE_CONFIG.descriptor} | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.description,
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.descriptor} | ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.descriptor} | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.description,
    images: ["/opengraph-image"],
  },
};

export default async function HomePage() {
  const [homeData, featuredReels] = await Promise.all([
    getHomePageData(),
    getFeaturedReels(),
  ]);

  return (
    <GsapPageReveal className="bg-canvas">
      <JsonLd
        data={buildVideoObjectJsonLd({
          video: homeData.showreel,
          description: SITE_CONFIG.description,
          pagePath: "/",
        })}
      />
      {/* 1. Split Hero with Right-Side 9:16 Showreel */}
      <HeroSection
        summaryLine={homeData.heroStatsSummary}
        showreel={homeData.showreel}
      />

      {/* 3..8. Foreground Editorial Stack */}
      <div className="relative z-10 bg-white">
        {/* 3. Bold Brand Statement ("What defines us") */}
        <BrandStatementSection />

        {/* 4. Featured Solutions Accordion */}
        <ServicesSection />

        {/* 5. Reels Showcase — Titanium iPhones on Dark Stage */}
        <ReelsShowcaseSection reels={featuredReels} />

        {/* 6. Minimal Client Logo Grid */}
        <ClientLogosSection logos={homeData.clientLogos} />

        {/* 7. The Minds Behind The Work — Staggered 7-Column Team Mosaic */}
        <TeamMindsSection className="mt-8 md:mt-14" />

        {/* 8. Trending Now (latest Wings of the Month edition) */}
        <MonthlySpotlightSection />

        {/* Blog */}
        <BlogPreviewSection posts={homeData.journalPreview} />

        {/* 9. Unboxed Partner Spotlight */}
        <PartnersSection partners={homeData.partnerSpotlights} />
      </div>
    </GsapPageReveal>
  );
}
