import Link from "next/link";
import { getAllNutshellEditions } from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Wings of the Month",
  description:
    "Explore the best of what Stratwings shipped every month: flagship brand campaigns, 3D CGI drops, high-performing Reels, ad films, and studio highlights.",
  path: "/wings-of-the-month",
});

export default function MonthInANutshellPage() {
  const editions = getAllNutshellEditions();

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Wings of the Month", path: "/wings-of-the-month" },
        ])}
      />

      {/* Centered editorial headline matching our live reference */}
      <section className="relative z-[1] bg-white px-[5%] pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <h1 data-gsap-split className="text-center font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-black sm:text-[42px] lg:text-[48px]">
          Wings of the Month
        </h1>
      </section>

      {/* Clean 3-column edition card grid */}
      <section
        aria-label="Wings of the Month editions"
        className="relative z-[1] bg-white px-[5%] pb-20 md:pb-28"
      >
        <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {editions.map((edition) => (
            <li key={edition.slug} data-gsap-stagger-item>
              <Link
                href={`/wings-of-the-month/${edition.slug}`}
                data-cursor-text="Read Edition"
                className="block w-full text-black"
              >
                <EditorialBanner
                  heading={edition.displayMonth.split(" ")[0]}
                  label="Wings of the Month"
                  accentHex={edition.banner.accentHex}
                  photo={edition.banner.photo}
                  className="rounded-[14px]"
                />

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
