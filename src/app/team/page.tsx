import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";

export const metadata = createPageMetadata({
  title: "Our Team | Meet The Stratwings Squad",
  description:
    "Meet the creative directors, Reels producers, performance marketers, designers, and Next.js engineers working out of Stratwings's Siliguri and Bangalore studios.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      {/* Centered Editorial Title Matching Live Reference */}
      <section className="relative z-[1] flex flex-col items-center bg-white p-[5%] max-[479px]:py-[10%]">
        <h1 className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]">
          Our Team
        </h1>
      </section>

      <TeamDirectory members={TEAM_MEMBERS} />
    </GsapPageReveal>
  );
}
