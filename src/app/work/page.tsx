import { Suspense } from "react";
import Link from "next/link";
import { INDUSTRIES } from "@data/industries";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { PortfolioExplorer } from "@/components/work/PortfolioExplorer";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkeletonSurface } from "@/components/shared/Skeleton";
import { ALL_WORK } from "@/components/work/all-work";
import { WorkFeedSkeleton } from "@/components/work/WorkFeedSkeleton";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Digital Marketing Case Studies",
  description:
    "Digital marketing case studies from Stratwings: social media, branding, websites, Reels and films for hotels, restaurants, jewellers, schools and shops.",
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
          <div className="bg-white">
            {/* Real heading and links so crawlers get content before the client explorer loads */}
            <div className="container-editorial pt-10 pb-5 sm:pt-14 sm:pb-6">
              <h1 className="font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0E0E11] sm:text-[42px] lg:text-[48px]">
                Work worth showing off.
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
            <WorkSubNav active="all" allCount={ALL_WORK.length} />
            <div className="container-editorial min-h-[60vh] pb-16 md:pb-24">
              <SkeletonSurface>
                <WorkFeedSkeleton />
              </SkeletonSurface>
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
