import Link from "next/link";
import { getAllNutshellEditions } from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { NutshellEditionArtwork } from "@/components/monthly/NutshellEditionArtwork";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Month In A Nutshell",
  description:
    "Explore the best of what Stratwings shipped every month: flagship brand campaigns, 3D CGI drops, high-performing Reels, ad films, and studio highlights.",
  path: "/month-in-a-nutshell",
});

export default function MonthInANutshellPage() {
  const editions = getAllNutshellEditions();

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Month In A Nutshell", path: "/month-in-a-nutshell" },
        ])}
      />

      {/* Centered editorial headline matching our live reference */}
      <section className="relative z-[1] bg-white px-[5%] pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <h1 className="text-center font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-black sm:text-[42px] lg:text-[48px]">
          Month In A Nutshell
        </h1>
      </section>

      {/* Clean 3-column edition card grid */}
      <section
        aria-label="Month In A Nutshell editions"
        className="relative z-[1] bg-white px-[5%] pb-20 md:pb-28"
      >
        <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {editions.map((edition) => (
            <li key={edition.slug}>
              <Link
                href={`/month-in-a-nutshell/${edition.slug}`}
                data-cursor-text="Read Edition"
                className="block w-full text-black"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-[14px]">
                  <NutshellEditionArtwork
                    theme={edition.theme}
                    editionLabel={edition.editionLabel}
                  />
                </div>

                <h2 className="mt-3 font-display text-[15px] font-medium leading-[1.4] text-black sm:text-base">
                  {edition.title}
                </h2>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </GsapPageReveal>
  );
}
