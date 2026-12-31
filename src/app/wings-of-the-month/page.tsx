import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllNutshellEditions } from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Wings of the Month",
  description:
    "Our favourite work from every month: brand campaigns, 3D CGI, Reels, ad films and the people at Stratwings Siliguri who made them.",
  path: "/wings-of-the-month",
});

export default function MonthInANutshellPage() {
  const [latest, ...older] = getAllNutshellEditions();

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Wings of the Month", path: "/wings-of-the-month" },
        ])}
      />

      <section className="container-editorial relative z-[1] bg-white pt-10 pb-8 sm:pt-14 sm:pb-10">
        <h1 className="type-hero text-ink">Wings of the Month</h1>
        <p data-gsap-hero-fade className="mt-3 text-[15px] leading-[1.6] text-[#555555] sm:text-base">
          The work we couldn&apos;t stop talking about, month by month.
        </p>
      </section>

      <section
        aria-label="Wings of the Month editions"
        className="container-editorial relative z-[1] bg-white pb-20 md:pb-28"
      >
        {/* Latest edition leads at full width */}
        <article>
          <Link
            href={`/wings-of-the-month/${latest.slug}`}
            data-cursor-text="Read Edition"
            className="grid items-center gap-5 text-black lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-8">
              <EditorialBanner
                heading={latest.displayMonth.split(" ")[0]}
                label="Wings of the Month"
                accentHex={latest.banner.accentHex}
                photo={latest.banner.photo}
                priority
                sizes="(min-width: 1024px) 45vw, 60vw"
                className="rounded-[16px] lg:rounded-[20px]"
              />
            </div>
            <div className="lg:col-span-4">
              <h2 className="type-display-3 text-ink">{latest.introHeading}</h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#444444] sm:text-base">
                {latest.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 border-b border-black/50 pb-0.5 text-sm font-medium">
                Read the edition
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>

        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 border-t border-black/10 pt-10 sm:grid-cols-2 md:mt-16 md:pt-14">
          {older.map((edition) => (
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
                <h2 className="mt-4 font-display text-[18px] font-medium leading-[1.35] tracking-[-0.02em] text-ink sm:text-[20px]">
                  {edition.introHeading}
                </h2>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#555555]">{edition.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </GsapPageReveal>
  );
}
