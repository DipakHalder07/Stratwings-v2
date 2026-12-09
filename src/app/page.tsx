import { getAllServices } from "@/lib/cms/services";
import { getFeaturedReels } from "@/lib/cms/clients";
import { getLatestMonthlyUpdate } from "@/lib/cms/monthly";
import { getHomePageData } from "@/lib/cms/home";
import { HeroSection } from "@/components/home/HeroSection";
import { ShowreelBand } from "@/components/home/ShowreelBand";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ReelsShowcaseSection } from "@/components/home/ReelsShowcaseSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TeamMindsSection } from "@/components/shared/TeamMindsSection";

export default async function HomePage() {
  const [homeData, featuredReels, services, latestMonthly] =
    await Promise.all([
      getHomePageData(),
      getFeaturedReels(),
      getAllServices(),
      getLatestMonthlyUpdate(),
    ]);

  return (
    <div className="bg-canvas">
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

        {/* 4. Featured Services Slider */}
        <ServicesSection services={services} />

        {/* 5. Reels Showcase — Titanium iPhones on Dark Stage */}
        <ReelsShowcaseSection reels={featuredReels} />

        {/* 6. Minimal Client Logo Grid */}
        <ClientLogosSection logos={homeData.clientLogos} />

        {/* 7. Trending Now ("Month In A Nutshell" + Clean Journal Rows) */}
        <JournalPreviewSection
          posts={homeData.journalPreview}
          monthly={latestMonthly}
        />

        {/* 8. The Minds Behind The Work — Staggered 9-Column Team Mosaic */}
        <TeamMindsSection />

        {/* 9. Unboxed Partner Spotlight */}
        <PartnersSection partners={homeData.partnerSpotlights} />
      </div>
    </div>
  );
}
