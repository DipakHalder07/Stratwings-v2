import { Suspense } from "react";
import { INDUSTRIES } from "@data/industries";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { PortfolioExplorer } from "@/components/work/PortfolioExplorer";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Work & Case Studies",
  description:
    "Explore Stratwings's video production, brand film, and 3D CGI case studies across Hospitality, Bridal, Nightlife, Retail, and D2C brands.",
  path: "/work",
});

export default async function WorkPage() {
  const [clients, services] = await Promise.all([
    getAllClients(),
    getAllServices(),
  ]);

  return (
    <div className="bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work & Case Studies", path: "/work" },
        ])}
      />
      <Suspense
        fallback={
          <div className="bg-white px-[5%] pb-[5%]">
            <div className="py-[5%]">
              <div className="h-12 w-72 rounded bg-[#e6e5e5]" />
            </div>
            <div className="border-t border-[#bdbdbd] py-5">
              <div className="ml-auto h-12 w-64 rounded-full bg-[#e6e5e5]" />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="aspect-video rounded-[10px] bg-[#e6e5e5]" />
              <div className="aspect-video rounded-[10px] bg-[#e6e5e5]" />
              <div className="aspect-video rounded-[10px] bg-[#e6e5e5]" />
            </div>
          </div>
        }
      >
        <PortfolioExplorer
          clients={clients}
          industries={INDUSTRIES}
          services={services}
        />
      </Suspense>
    </div>
  );
}
