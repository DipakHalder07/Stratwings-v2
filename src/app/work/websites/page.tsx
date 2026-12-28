import { WEBSITE_PORTFOLIO } from "@data/portfolios";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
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
      <section className="relative z-[1] flex flex-col items-start bg-white p-[5%]">
        <div className="overflow-hidden">
          <h1
            data-gsap-line
            className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            Digital Flagships Built For Speed &amp; Conversion
          </h1>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-[#444444] sm:text-base">
          Business websites and online stores for jewellers, builders, hotels, universities, and more. Every
          one is designed to load fast and turn visitors into customers.
        </p>
      </section>

      <WorkSubNav active="websites" />

      <WebsitePortfolioView items={WEBSITE_PORTFOLIO} />
    </GsapPageReveal>
  );
}

