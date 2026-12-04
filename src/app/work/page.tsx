import { Suspense } from "react";
import { INDUSTRIES } from "@data/industries";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { PortfolioExplorer } from "@/components/work/PortfolioExplorer";
import { CtaBand } from "@/components/shared/CtaBand";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Work & Case Studies",
  description:
    "Explore Stratwings's results-oriented digital marketing case studies across Hotels & Resorts, Restaurants & Cafes, Fashion & Bridal, Nightlife & Events, and more.",
  path: "/work",
});

export default async function WorkPage() {
  const [clients, services] = await Promise.all([
    getAllClients(),
    getAllServices(),
  ]);

  return (
    <div className="bg-canvas">
      <GsapPageReveal>
        <EditorialPageHero
          lines={["Explore Our Latest Work"]}
          subtitle="Filter by industry or capability to inspect Reels, editorial posts, brand films, photography, and before-and-after growth stories."
        />
      </GsapPageReveal>

      {/* Filterable Portfolio Grid */}
      <section className="pt-4 pb-16 md:pb-24">
        <div className="container-editorial">
          <Suspense
            fallback={
              <div className="space-y-8">
                <div className="h-24 rounded-2xl bg-subtle" />
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  <div className="h-[340px] rounded-2xl bg-subtle" />
                  <div className="h-[340px] rounded-2xl bg-subtle" />
                  <div className="h-[340px] rounded-2xl bg-subtle" />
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
      </section>

      <GsapPageReveal>
        <CtaBand
          eyebrow="Want results like these?"
          headline="Let's map your next 90 days of growth."
          description="Share your goals and category—we'll reply with relevant benchmarks and a tailored execution roadmap."
          primaryLabel="Start a Project"
          primaryHref="/contact"
          secondaryLabel="Request Free Audit"
          secondaryHref="/audit"
        />
      </GsapPageReveal>
    </div>
  );
}

