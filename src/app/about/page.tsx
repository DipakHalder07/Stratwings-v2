import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CAL_POPUP_ATTRS } from "@/lib/cal";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/jsonld";
import { AboutPrinciplesSection } from "@/components/about/AboutPrinciplesSection";
import { AboutFoundersSection } from "@/components/about/AboutFoundersSection";
import { FounderLetterSection } from "@/components/about/FounderLetterSection";
import {
  AboutTeamStack,
  type TeamStackPhoto,
} from "@/components/about/AboutTeamStack";

const ABOUT_TEAM_PHOTOS: TeamStackPhoto[] = [
  {
    id: "siliguri-team-group",
    src: "/images/team/stratwings-team-group.jpg",
    alt: "The Stratwings film production, creative direction, and studio team in Siliguri",
    caption: "Stratwings Team · Siliguri",
    objectPosition: "top",
  },
  {
    id: "production-chalsa-set",
    src: "/images/real/chalsa-showreel-poster.jpg",
    alt: "Stratwings production crew on location shooting commercial hospitality cinema",
    caption: "On Location · Commercial Film Production",
    objectPosition: "center",
  },
  {
    id: "specsbunker-diwali-set",
    src: "/images/cases/specsbunker-film-1.jpg",
    alt: "Festive brand ad film lighting and talent direction for SpecsBunker",
    caption: "SpecsBunker · Diwali Ad Film Set",
    objectPosition: "center",
  },
  {
    id: "gokul-outlet-shoot",
    src: "/images/cases/gokul-store-table.jpg",
    alt: "In-store friend-group commercial shoot at Gokul Fresh Siliguri",
    caption: "Gokul Fresh · Siliguri Commercial Shoot",
    objectPosition: "center",
  },
];

export const metadata = createPageMetadata({
  title: "About Our Digital Marketing Agency",
  description:
    "Founded in 2023 in Siliguri, Stratwings is a full-service digital marketing agency of strategists, designers, developers, media buyers, and filmmakers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd
        data={buildWebPageJsonLd({
          type: "AboutPage",
          name: "About Stratwings",
          description:
            "Founded in 2023 in Siliguri, Stratwings is a full-service digital marketing agency of strategists, designers, developers, media buyers, and filmmakers.",
          path: "/about",
        })}
      />
      {/* 1 & 2. Split Hero + Stacked White-Bordered Team Photo Deck behind Transparent Header */}
      <div className="relative isolate -mt-16 overflow-x-clip bg-white pt-16 text-black lg:-mt-[67.6px] lg:pt-[67.6px]">
        {/* Two subtle diagonal blurred blue light beams matching the site hero language */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-[32%] -z-10 h-[560px] w-[170px] rotate-[34deg] rounded-full bg-gradient-to-b from-[#2257EB]/24 via-[#3B72FF]/15 to-transparent blur-[60px] sm:w-[210px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-[52%] -z-10 h-[580px] w-[150px] rotate-[34deg] rounded-full bg-gradient-to-b from-[#5B87FF]/22 via-[#2257EB]/14 to-transparent blur-[66px] sm:w-[190px]"
        />

        <section className="relative z-[1] px-5 pt-16 pb-10 sm:px-9 sm:pt-24 sm:pb-12 lg:px-[72px]">
          <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <h1 data-gsap-split className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.028em] text-black sm:text-[46px] lg:text-[54px]">
                Built by people who care{" "}
                <span className="sm:block">about the work</span>
              </h1>
            </div>

            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
              <div data-gsap-hero-fade className="w-full max-w-md">
                <p className="text-[15px] leading-[1.6] text-[#555555] sm:text-base">
                  We&apos;re a team in Siliguri who values clear thinking, open collaboration, and
                  work that holds up over time.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    {...CAL_POPUP_ATTRS}
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-6 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
                  >
                    <span>Book a Call</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <Link
                    href="/careers"
                    className="inline-flex h-12 items-center justify-center rounded-[10px] border border-black/15 bg-white px-6 font-display text-sm font-medium text-black hover:border-black cursor-pointer"
                  >
                    View Open Positions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stacked White-Bordered Team Photo Deck */}
        <AboutTeamStack photos={ABOUT_TEAM_PHOTOS} />
      </div>

      {/* 3. Asymmetric 29% / 70% Mission Narrative Split */}
      <section className="relative z-[1] bg-white px-5 pt-6 pb-[5%] sm:px-9 sm:pt-10 lg:px-[72px]">
        <div className="flex w-full flex-col gap-[25px] md:flex-row md:gap-0">
          <h2 data-gsap-split className="text-xl font-bold leading-[1.6] text-black md:w-[29%] md:shrink-0 lg:text-[26px]">
            Our mission: bringing flagship creative craft and measurable growth across India.
          </h2>

          <div data-gsap-children className="flex flex-col gap-[1.4em] text-base leading-[1.2] text-black md:pl-10 md:leading-[1.4] min-[1440px]:w-[70%]">
            <p>
              Stratwings was founded in 2023 in Siliguri with one clear conviction: ambitious
              hospitality, lifestyle, retail, and growth-stage brands outside metro agency rooms
              deserve world-class creative taste and commercial accountability under one roof.
            </p>
            <p>
              Today we are a full-service digital marketing agency. Social media, SEO, paid ads,
              websites, branding, and analytics sit alongside our own film, Reels, and 3D CGI
              production, run by lean, senior-led teams at our Siliguri studio.
            </p>
            <p>
              Our aim is to simplify growth by acting as one cohesive partner across your entire
              customer journey. Rather than handing briefs off between fragmented vendors, every
              strategist, director, designer, media buyer, and developer ships together.
            </p>
            <p>
              By aligning story and performance, we build campaigns that fill hotel rooms in peak
              season, pack restaurant tables, drive bridal appointments, and sell out venues, turning
              everyday touchpoints into lasting brand equity.
            </p>
            <p>
              Unified strategy, craft, and technology built so your brand takes flight and compounds
              month after month.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Founder Letter Postcard */}
      <FounderLetterSection />

      {/* 5. Meet the Co-Founders */}
      <AboutFoundersSection />

      {/* 6. Principles 4x2 Card Grid */}
      <AboutPrinciplesSection
        title="Principles That Matter"
        subtitle="Eight clear standards our Siliguri studio works by on every shoot, campaign, and website build."
      />
    </GsapPageReveal>
  );
}
