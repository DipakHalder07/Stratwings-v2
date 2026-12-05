import { getAllServices } from "@/lib/cms/services";
import { getFeaturedClients, getFeaturedReels } from "@/lib/cms/clients";
import { getLatestMonthlyUpdate } from "@/lib/cms/monthly";
import { getHomePageData } from "@/lib/cms/home";
import { HeroSection } from "@/components/home/HeroSection";
import { ShowreelBand } from "@/components/home/ShowreelBand";
import { BrandStatementSection } from "@/components/home/BrandStatementSection";
import { CaseStudySliderSection } from "@/components/home/CaseStudySliderSection";
import { ReelsShowcaseSection } from "@/components/home/ReelsShowcaseSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { PartnersSection } from "@/components/home/PartnersSection";

export default async function HomePage() {
  const [homeData, featuredClients, featuredReels, services, latestMonthly] =
    await Promise.all([
      getHomePageData(),
      getFeaturedClients(),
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

      {/* 3..9. Foreground Editorial Stack */}
      <div className="relative z-10 bg-white">
        {/* 3. Bold Brand Statement ("What defines us") */}
        <BrandStatementSection />

        {/* 4. Featured Case Studies */}
        <CaseStudySliderSection clients={featuredClients} />

        {/* 5. Reels Showcase — Titanium iPhones on Dark Stage */}
        <ReelsShowcaseSection reels={featuredReels} />

        {/* 6. Services / Capabilities */}
        <ServicesSection services={services} />

        {/* 7. Minimal Client Logo Grid */}
        <ClientLogosSection logos={homeData.clientLogos} />

        {/* 8. Trending Now ("Month In A Nutshell" + Clean Journal Rows) */}
        <JournalPreviewSection
          posts={homeData.journalPreview}
          monthly={latestMonthly}
        />

        {/* 9. Unboxed Partner Spotlight */}
        <PartnersSection partners={homeData.partnerSpotlights} />
      </div>
    </div>
  );
}
