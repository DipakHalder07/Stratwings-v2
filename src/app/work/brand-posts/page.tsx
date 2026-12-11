import { CLIENT_LOGOS } from "@data/home";
import { BRAND_POST_PORTFOLIO, INSTAGRAM_CAMPAIGN_HIGHLIGHTS } from "@data/portfolios";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { BrandPostPortfolioView } from "@/components/work/BrandPostPortfolioView";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Brand Identity & Social Posts Portfolio",
  description:
    "Explore brand identities, logos, art direction, and high-saving Instagram carousels & campaign posts created by Stratwings.",
  path: "/work/brand-posts",
});

export default function BrandPostsPortfolioPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: "Brand Identity & Social Posts", path: "/work/brand-posts" },
        ])}
      />
      <section className="relative z-[1] flex flex-col items-start bg-white p-[5%]">
        <div className="overflow-hidden">
          <h1
            data-gsap-line
            className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            Brand Worlds, Editorial Feeds &amp; Social Systems
          </h1>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-[#444444] sm:text-base">
          Visual identities, hospitality print collateral, bridal lookbooks, and high-saving social
          campaigns crafted for unmistakable recall.
        </p>
      </section>

      <WorkSubNav active="brand-posts" />

      <BrandPostPortfolioView
        logos={CLIENT_LOGOS}
        posts={BRAND_POST_PORTFOLIO}
        instagramCampaigns={INSTAGRAM_CAMPAIGN_HIGHLIGHTS}
      />
    </GsapPageReveal>
  );
}

