import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { OPEN_ROLES } from "@data/careers";
import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { AboutPrinciplesSection } from "@/components/about/AboutPrinciplesSection";
import { ColleagueVoicesSection } from "@/components/careers/ColleagueVoicesSection";
import { CareersClientSection } from "@/components/careers/CareersClientSection";
import { Marquee } from "@/components/shared/Marquee";

export const metadata = createPageMetadata({
  title: "Careers at Stratwings | Siliguri Studio",
  description:
    "Join Stratwings's creative, Reels production, performance marketing, and Next.js engineering squads in Siliguri. Apply online with your resume.",
  path: "/careers",
});

interface GalleryFrame {
  src: string;
  alt: string;
  objectTop?: boolean;
}

const GALLERY_ROW_ONE: GalleryFrame[] = [
  {
    src: "/images/team/stratwings-team-group.jpg",
    alt: "The Stratwings team gathered together at our Siliguri studio",
    objectTop: true,
  },
  {
    src: "/images/careers/careers-studio-daylight.jpg",
    alt: "Stratwings team collaborating around a laptop in our sunlit studio",
  },
  {
    src: "/images/placeholders/showreel-poster.jpg",
    alt: "Stratwings film crew lighting a hospitality commercial set",
  },
  {
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "On-location hospitality rooftop campaign shoot in Siliguri",
  },
  {
    src: "/images/placeholders/studio-editorial.jpg",
    alt: "Siliguri brand design and creative strategy workspace",
  },
];

const GALLERY_ROW_TWO: GalleryFrame[] = [
  {
    src: "/images/placeholders/case-kolkata-odyssey.jpg",
    alt: "Live event coverage and festival stage production",
  },
  {
    src: "/images/real/grand-casa-lobby.jpg",
    alt: "Architectural hotel campaign shoot produced by Stratwings",
  },
  {
    src: "/images/placeholders/case-grand-casa.jpg",
    alt: "Blue-hour twilight hospitality shoot in North Bengal",
  },
  {
    src: "/images/cases/raag-minimal.jpg",
    alt: "Art-directed cocktail bar brand photography",
  },
  {
    src: "/images/placeholders/case-anuraaga.jpg",
    alt: "Bridal couture editorial campaign production",
  },
];

function GalleryCard({ frame }: { frame: GalleryFrame }) {
  return (
    <div className="relative aspect-[16/10] w-[260px] shrink-0 overflow-hidden rounded-[14px] bg-[#efefef] sm:w-[330px] lg:w-[390px]">
      <Image
        src={frame.src}
        alt={frame.alt}
        fill
        loading="eager"
        sizes="(min-width: 1024px) 390px, (min-width: 640px) 330px, 260px"
        className={frame.objectTop ? "object-cover object-top" : "object-cover"}
      />
    </div>
  );
}

export default function CareersPage() {
  return (
    <div className="bg-white text-black">
      {/* 1 & 2. Clean White Hero + Two-Row Photo Gallery with 2 Soft Blue Blur Gradients extending behind transparent header */}
      <div className="relative isolate -mt-16 overflow-hidden bg-white pt-16 text-black lg:-mt-[67.6px] lg:pt-[67.6px]">
        {/* Two diagonal top-right to bottom-left blurred blue light-beam gradients on white canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-[36%] -z-10 h-[580px] w-[170px] rotate-[34deg] rounded-full bg-gradient-to-b from-[#2257EB]/30 via-[#3B72FF]/20 to-transparent blur-[58px] sm:w-[210px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-[54%] -z-10 h-[600px] w-[150px] rotate-[34deg] rounded-full bg-gradient-to-b from-[#5B87FF]/28 via-[#2257EB]/18 to-transparent blur-[64px] sm:w-[190px]"
        />

        {/* Centered Hero Copy + Single Primary CTA */}
        <section className="relative z-[1] px-[5%] pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-black sm:text-[50px] lg:text-[62px]">
              Build the Work You&apos;ll
              <span className="block">
                Be{" "}
                <span className="font-serif font-normal italic tracking-[-0.01em]">
                  Proud Of
                </span>
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.6] text-[#555555] sm:text-base">
              Build standout brands, films, and websites with our Siliguri studio. Explore our
              culture, core principles, and current openings below.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href="#openings"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
              >
                <span>View Open Roles</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Full-Bleed Two-Row Studio & Team Photo Gallery */}
        <section
          aria-label="Life at Stratwings gallery"
          className="relative z-[1] space-y-4 pb-16 sm:space-y-5 sm:pb-24"
        >
          <Marquee
            durationSeconds={48}
            pauseOnHover={false}
            ariaLabel="Stratwings studio and team highlights row one"
          >
            {GALLERY_ROW_ONE.map((frame) => (
              <GalleryCard key={frame.src} frame={frame} />
            ))}
          </Marquee>

          <Marquee
            reverse
            durationSeconds={54}
            pauseOnHover={false}
            ariaLabel="Stratwings shoots and culture highlights row two"
          >
            {GALLERY_ROW_TWO.map((frame) => (
              <GalleryCard key={frame.src} frame={frame} />
            ))}
          </Marquee>
        </section>
      </div>

      {/* 3. Principles 4x2 Card Grid */}
      <div className="border-t border-black/10 bg-white">
        <AboutPrinciplesSection
          title="Principles That Matter"
          subtitle="Before you apply, here are the eight values our Siliguri team works by every day."
        />
      </div>

      {/* 4. Hear From Your Future Colleagues Carousel */}
      <ColleagueVoicesSection members={TEAM_MEMBERS} />

      {/* 5. Current Openings + Portfolio & Resume Application */}
      <section
        id="openings"
        className="relative z-[1] border-t border-black/15 bg-white px-[5%] py-16 md:py-24"
      >
        <CareersClientSection roles={OPEN_ROLES} />
      </section>
    </div>
  );
}
