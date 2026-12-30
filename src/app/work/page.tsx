import { Suspense } from "react";
import Link from "next/link";
import { INDUSTRIES } from "@data/industries";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { PortfolioExplorer } from "@/components/work/PortfolioExplorer";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Digital Marketing Case Studies",
  description:
    "See Stratwings case studies in social media, branding, websites, Reels, and brand films for hospitality, bridal, nightlife, retail, and D2C brands.",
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
          { name: "Digital Marketing Case Studies", path: "/work" },
        ])}
      />
      <Suspense
        fallback={
          <div className="container-editorial bg-white pb-16">
            {/* Real heading and links so crawlers get content before the client explorer loads */}
            <div className="pt-10 pb-5 sm:pt-14 sm:pb-6">
              <h1 className="font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0E0E11] sm:text-[42px] lg:text-[48px]">
                Works.
              </h1>
            </div>
            <ul className="sr-only">
              {clients.map((client) => (
                <li key={client.slug}>
                  <Link href={`/work/${client.slug}`}>
                    {client.name}: {client.industryLabel} case study
                  </Link>
                </li>
              ))}
            </ul>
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
