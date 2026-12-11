import type { Metadata } from "next";
import { SITE_CONFIG } from "@data/site";
import { getFeaturedReels } from "@/lib/cms/clients";
import { getHomePageData } from "@/lib/cms/home";
import { getSiteUrl } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildVideoObjectJsonLd } from "@/lib/seo/jsonld";
import { HeroSection } from "@/components/home/HeroSection";
import { ShowreelBand } from "@/components/home/ShowreelBand";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ReelsShowcaseSection } from "@/components/home/ReelsShowcaseSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TeamMindsSection } from "@/components/shared/TeamMindsSection";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_CONFIG.name} | Video Production & Brand Film Studio`,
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
    title: `${SITE_CONFIG.name} | Video Production & Brand Film Studio`,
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
        alt: `${SITE_CONFIG.name} | Video Production & Brand Film Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Video Production & Brand Film Studio`,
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
    <div className="bg-canvas">
      <JsonLd
        data={buildVideoObjectJsonLd({
          video: homeData.showreel,
          description: SITE_CONFIG.description,
          pagePath: "/",
        })}
      />
      {/* 1 & 2. Sticky Hero + Cinema Showreel scoped to upper stage so Hero releases cleanly before lower sections */}
      <div className="relative">
        <HeroSection summaryLine={homeData.heroStatsSummary} />
        <div className="relative z-10">
          <ShowreelBand showreel={homeData.showreel} />
        </div>
      </div>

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

        {/* 8. Trending Now ("Wings of the Month" + Blog Rows) */}
        <JournalPreviewSection posts={homeData.journalPreview} />

        {/* 9. Unboxed Partner Spotlight */}
        <PartnersSection partners={homeData.partnerSpotlights} />
      </div>
    </div>
  );
}
