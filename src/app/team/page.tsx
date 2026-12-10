import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";

export const metadata = createPageMetadata({
  title: "Our Team | Meet The Stratwings Squad",
  description:
    "Meet the creative directors, Reels producers, performance marketers, designers, and Next.js engineers working out of Stratwings's Siliguri studio.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <div className="bg-white text-black">
      <TeamDirectory members={TEAM_MEMBERS} />
    </div>
  );
}
