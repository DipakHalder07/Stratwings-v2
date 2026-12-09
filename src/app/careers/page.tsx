import { OPEN_ROLES } from "@data/careers";
import { AGENCY_SHOWREEL } from "@data/home";
import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { AboutPrinciplesSection } from "@/components/about/AboutPrinciplesSection";
import { ColleagueVoicesSection } from "@/components/careers/ColleagueVoicesSection";
import { CareersClientSection } from "@/components/careers/CareersClientSection";
import { VideoPlayer } from "@/components/shared/VideoPlayer";

export const metadata = createPageMetadata({
  title: "Careers at Stratwings | Siliguri & Bangalore",
  description:
    "Join Stratwings's creative, Reels production, performance marketing, and Next.js engineering squads in Siliguri and Bangalore. Apply online with your resume.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <div className="bg-white text-black">
      {/* 1. Minimal Bold White Hero (Schbang Careers Pattern) */}
      <section className="relative z-[1] flex flex-col items-start bg-white p-[5%] sm:pr-[25%]">
        <h1 className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[42px] sm:leading-[1.32] xl:text-[48px] xl:leading-[1.3]">
          Taking the best of creative talent across India to the world.
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-[#333333] sm:text-base">
          Want a sneak peek inside Stratwings? Watch our studio film, explore our core
          principles, and apply to be part of our Siliguri or Bangalore teams.
        </p>
        <a
          href="#openings"
          className="mt-6 inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
        >
          <span>See All Openings</span>
          <ElongatedArrow />
        </a>
      </section>

      {/* 2. Full-Width Widescreen Studio Culture Video */}
      <section className="relative z-[1] bg-white px-[5%] pb-12 sm:pb-16">
        <div className="aspect-video w-full overflow-hidden bg-black">
          <VideoPlayer
            video={{
              ...AGENCY_SHOWREEL,
              title: "Life at Stratwings: Studio Production & Culture",
              poster: {
                src: "/images/careers/careers-studio-daylight.jpg",
                alt: "Stratwings team collaborating around a laptop in our sunlit daylight studio",
                width: 1376,
                height: 768,
              },
            }}
            aspectRatio="16/9"
            cleanPhoneFrame
            showCaption={false}
            priority
            className="h-full w-full rounded-none border-0"
          />
        </div>
      </section>

      {/* 3. Principles Manifesto Heading + Horizontal Scroll Cards + Centered CTA */}
      <section className="relative z-[1] bg-white pt-[5%]">
        <div className="px-[5%]">
          <h2 className="my-5 whitespace-pre-line text-[24px] font-semibold leading-[1.2] text-black sm:my-0 sm:text-[28px] sm:leading-[1.5] lg:text-[32px]">
            {"Have you got what it takes to build with Stratwings?\nCheck out our core principles. If they align with your values, do apply."}
          </h2>
        </div>

        <AboutPrinciplesSection />

        <div className="flex justify-center bg-white px-[5%] pb-16 pt-4">
          <a
            href="#openings"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
          >
            <span>See All Openings</span>
            <ElongatedArrow />
          </a>
        </div>
      </section>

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
