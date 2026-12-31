import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllNutshellEditions } from "@data/nutshell";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { EditorialBanner } from "@/components/shared/EditorialBanner";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { ALL_WORK } from "@/components/work/all-work";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Wings of the Month",
  description:
    "Monthly case studies from Stratwings, a digital marketing agency in Siliguri: brand campaigns, 3D CGI, Reels and ad films, with the results.",
  path: "/wings-of-the-month",
});

export default function MonthInANutshellPage() {
  const [latest, ...older] = getAllNutshellEditions();

  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: "Wings of the Month", path: "/wings-of-the-month" },
        ])}
      />

      <section className="container-editorial relative z-[1] bg-white pt-10 pb-5 sm:pt-14 sm:pb-6">
        <h1 className="type-hero text-ink">Wings of the Month</h1>
        <p data-gsap-hero-fade className="mt-3 text-[15px] leading-[1.6] text-[#555555] sm:text-base">
          Our best case studies, month by month.
        </p>
      </section>

      <WorkSubNav active="wings" allCount={ALL_WORK.length} />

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
                See the case studies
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
