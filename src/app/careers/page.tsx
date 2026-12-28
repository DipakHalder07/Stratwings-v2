import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { OPEN_ROLES } from "@data/careers";
import { createPageMetadata } from "@/lib/seo/metadata";
import { WorkingAtStratwingsSection } from "@/components/careers/WorkingAtStratwingsSection";
import { CareersClientSection } from "@/components/careers/CareersClientSection";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { Marquee } from "@/components/shared/Marquee";

export const metadata = createPageMetadata({
  title: "Digital Marketing Jobs in Siliguri",
  description:
    "Join the Stratwings digital marketing team in Siliguri. See open roles in media, design, development, and video, and apply online with your portfolio.",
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
    src: "/images/real/chalsa-showreel-poster.jpg",
    alt: "Stratwings production crew on location shooting a resort film",
  },
  {
    src: "/images/cases/specsbunker-film-1.jpg",
    alt: "SpecsBunker festive Diwali commercial production frame",
  },
  {
    src: "/images/real/grand-casa-rooftop.jpg",
    alt: "On-location hospitality rooftop campaign shoot in Siliguri",
  },
  {
    src: "/images/cases/gokul-store-table.jpg",
    alt: "In-store friend-group commercial shoot at Gokul Fresh Siliguri",
  },
];

const GALLERY_ROW_TWO: GalleryFrame[] = [
  {
    src: "/images/cases/designwale-carpentry.jpg",
    alt: "On-site architectural interior production for Designwale",
  },
  {
    src: "/images/real/grand-casa-lobby.jpg",
    alt: "Architectural hotel campaign shoot produced by Stratwings",
  },
  {
    src: "/images/real/summit-enigma-poster.jpg",
    alt: "Mountain resort commercial storytelling shoot in North Bengal",
  },
  {
    src: "/images/cases/hashtag-film-2.jpg",
    alt: "Cocktail and pasta filmed at Hashtag Siliguri",
  },
  {
    src: "/images/cases/hirs-film-1.jpg",
    alt: "Student campus film production at HIRS Siliguri",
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
    <GsapPageReveal className="bg-white text-black">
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
            <h1 data-gsap-split className="font-display text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-black sm:text-[50px] lg:text-[62px]">
              Build the Work You&apos;ll
              <span className="block">
                Be{" "}
                <span className="font-serif font-normal italic tracking-[-0.01em]">
                  Proud Of
                </span>
              </span>
            </h1>
            <p data-gsap-hero-fade className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.6] text-[#555555] sm:text-base">
              Build standout brands, films, and websites with our Siliguri studio. Explore how we
              work and send your application below.
            </p>
            <div data-gsap-hero-fade className="mt-7 flex justify-center">
              <a
                href="#apply"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 font-display text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
              >
                <span>Apply Now</span>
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

      {/* 3. What working at Stratwings looks like? (3x2 Asymmetric Card Grid) */}
      <WorkingAtStratwingsSection />

      {/* 4. Portfolio & Resume Application Form */}
      <section
        id="apply"
        className="relative z-[1] scroll-mt-16 border-t border-black/10 bg-white px-[5%] py-16 md:py-24"
      >
        <CareersClientSection roles={OPEN_ROLES} />
      </section>
    </GsapPageReveal>
  );
}
