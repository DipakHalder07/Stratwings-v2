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
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { MonthlySpotlightSection } from "@/components/home/MonthlySpotlightSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { JournalPreviewSection } from "@/components/home/JournalPreviewSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { CtaBand } from "@/components/shared/CtaBand";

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
      {/* 1. Giant Headline Hero + Stats + Outlined Kinetic Ticker */}
      <HeroSection
        stats={homeData.stats}
        summaryLine={homeData.heroStatsSummary}
      />

      {/* 2. Widescreen Dark Cinema Showreel Band + Foreground Editorial Stack sliding over sticky Hero */}
      <div className="relative z-10">
        <ShowreelBand showreel={homeData.showreel} />

      {/* 3. Bold Brand Statement ("What defines us") */}
      <BrandStatementSection />

      {/* 4. Featured Case Studies — Large Horizontal Slider */}
      <CaseStudySliderSection clients={featuredClients} />

      {/* 5. Reels Showcase — Dark 9:16 Phone-Mockup Carousel */}
      <ReelsShowcaseSection reels={featuredReels} />

      {/* 6. Services / Solutions — Hover-Expand Editorial Rows */}
      <ServicesSection services={services} />

      {/* 7. Industries We Serve — Chips Linking to Filtered Portfolio */}
      <IndustriesSection industries={homeData.industries} />

      {/* 8. Client Logo Gallery & Infinite Marquee */}
      <ClientLogosSection logos={homeData.clientLogos} />

      {/* 9. This Month at Stratwings (from /data/monthly/YYYY-MM.json) */}
      <MonthlySpotlightSection monthly={latestMonthly} />

      {/* 10. Testimonials Slider (Text & Video) */}
      <TestimonialsSection testimonials={homeData.testimonials} />

      {/* 11. Journal Preview ("Trending Now" — 3 Latest Posts) */}
      <JournalPreviewSection posts={homeData.journalPreview} />

      {/* 12. Partner Badges Spotlight & Marquee */}
      <PartnersSection partners={homeData.partnerSpotlights} />

      {/* 13. Final CTA Band with Contact Shortcut */}
      <CtaBand
        eyebrow="Start Something Memorable"
        headline="Ready to make your brand the one everyone in your city talks about?"
        description="Book a 20-minute discovery call with our Siliguri or Bangalore strategists, or request a complimentary digital & Instagram teardown."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Request Free Audit"
        secondaryHref="/audit"
          tone="dark"
          className="bg-canvas pb-6 md:pb-10"
        />
      </div>
    </div>
  );
}
