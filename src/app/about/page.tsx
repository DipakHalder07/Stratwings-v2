import { createPageMetadata } from "@/lib/seo/metadata";
import { AboutPrinciplesSection } from "@/components/about/AboutPrinciplesSection";
import {
  AboutTeamStack,
  type TeamStackPhoto,
} from "@/components/about/AboutTeamStack";

const ABOUT_TEAM_PHOTOS: TeamStackPhoto[] = [
  {
    id: "siliguri-team-group",
    src: "/images/team/stratwings-team-group.jpg",
    alt: "The Stratwings creative, media, and engineering team together at our Siliguri studio",
    caption: "Stratwings Team · Siliguri",
    objectPosition: "top",
  },
  {
    id: "siliguri-studio-daylight",
    src: "/images/careers/careers-studio-daylight.jpg",
    alt: "Stratwings strategists and designers collaborating around a laptop in our sunlit studio",
    caption: "Inside the Siliguri Studio",
    objectPosition: "center",
  },
  {
    id: "production-crew-set",
    src: "/images/placeholders/showreel-poster.jpg",
    alt: "Stratwings film crew lighting a hospitality commercial set",
    caption: "On Set · Commercial Film Production",
    objectPosition: "center",
  },
  {
    id: "brand-craft-desk",
    src: "/images/placeholders/studio-editorial.jpg",
    alt: "Stratwings brand identity and photography craft workspace in daylight",
    caption: "Design & Editorial Craft · Siliguri",
    objectPosition: "center",
  },
];

export const metadata = createPageMetadata({
  title: "About Us & Our Values",
  description:
    "Founded in 2023 in Siliguri, West Bengal, Stratwings unites creative storytelling, video production, paid media, SEO, and web engineering under one roof.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white text-black">
      {/* 1. Stark Editorial Title */}
      <section className="relative z-[1] flex flex-col items-start bg-white px-[5%] pt-[5%] pb-6 sm:pb-8">
        <h1 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[37px] sm:leading-[1.3] md:text-[36px] lg:text-[48px] xl:leading-[1.2]">
          Every brand has a story. We help you tell it right.
        </h1>
      </section>

      {/* 2. Stacked White-Bordered Team Photo Deck */}
      <AboutTeamStack photos={ABOUT_TEAM_PHOTOS} />

      {/* 3. Top Divider + Asymmetric 29% / 70% Mission Narrative Split */}
      <section className="relative z-[1] bg-white px-[5%] pb-[5%]">
        <div className="flex flex-col gap-[25px] border-t border-[#bbbbbb] pt-[5%] md:flex-row md:gap-0">
          <h2 className="text-xl font-bold leading-[1.6] text-black md:w-[29%] md:shrink-0 lg:text-[26px]">
            Our mission: bringing flagship creative craft and measurable growth across India.
          </h2>

          <div className="flex flex-col gap-[1.4em] text-base leading-[1.2] text-black md:pl-10 md:leading-[1.4] min-[1440px]:w-[70%]">
            <p>
              Stratwings was founded in 2023 in Siliguri with one clear conviction: ambitious
              hospitality, lifestyle, retail, and growth-stage brands outside metro agency rooms
              deserve world-class creative taste and commercial accountability under one roof.
            </p>
            <p>
              At Stratwings, we deliver integrated creative, short-form video production, paid media,
              search, and modern web engineering, uniting every interdependent craft inside lean,
              senior-led teams operating from our Siliguri studio.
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

      {/* 3. Principles 4x2 Card Grid */}
      <div className="border-t border-black/10">
        <AboutPrinciplesSection
          title="Principles That Matter"
          subtitle="Eight clear standards our Siliguri studio works by on every shoot, campaign, and website build."
        />
      </div>
    </div>
  );
}
