import { WEBSITE_PORTFOLIO } from "@data/portfolios";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ALL_WORK } from "@/components/work/all-work";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { WebsitePortfolioView } from "@/components/work/WebsitePortfolioView";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Website Design Portfolio",
  description:
    "See websites for jewellers, real estate, hotels, food brands, a university, and online stores. Preview each homepage and visit the live site.",
  path: "/work/websites",
});

export default function WebsitesPortfolioPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: "Websites", path: "/work/websites" },
        ])}
      />
      <section className="container-editorial relative z-[1] flex flex-col items-start bg-white pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="overflow-hidden">
          <h1
            className="text-[20px] font-bold leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            Websites we&apos;ve built
          </h1>
        </div>
      </section>

      <WorkSubNav active="websites" allCount={ALL_WORK.length} />

      <WebsitePortfolioView items={WEBSITE_PORTFOLIO} />
    </GsapPageReveal>
  );
}

