import { CLIENT_LOGOS } from "@data/home";
import { BRAND_POST_PORTFOLIO } from "@data/portfolios";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ALL_WORK } from "@/components/work/all-work";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { BrandPostPortfolioView } from "@/components/work/BrandPostPortfolioView";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Brand Identity & Social Posts Portfolio",
  description:
    "Logos, brand identity design, Instagram carousels and campaign posts by Stratwings in Siliguri. The kind people save for later.",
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
      <section className="container-editorial relative z-[1] flex flex-col items-start bg-white pt-10 pb-5 sm:pt-14 sm:pb-6">
        <div className="overflow-hidden">
          <h1 className="type-hero text-ink">
            Brand identity with a pulse.
          </h1>
        </div>
      </section>

      <WorkSubNav active="brand-posts" allCount={ALL_WORK.length} />

      <BrandPostPortfolioView
        logos={CLIENT_LOGOS}
        posts={BRAND_POST_PORTFOLIO}
      />
    </GsapPageReveal>
  );
}

