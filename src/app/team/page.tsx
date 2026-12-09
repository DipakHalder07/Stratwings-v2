import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";
import { TeamMindsSection } from "@/components/shared/TeamMindsSection";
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
      {/* Staggered 9-Column Team Mosaic Hero */}
      <TeamMindsSection headingTag="h1" />

      <TeamDirectory members={TEAM_MEMBERS} />
    </GsapPageReveal>
  );
}
