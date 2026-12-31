import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";

export const metadata = createPageMetadata({
  title: "Meet Our Digital Marketing Team",
  description:
    "Meet the strategists, designers, developers, editors and filmmakers at Stratwings, the digital marketing agency in Siliguri. Yes, they're this fun in person.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <div className="bg-white text-black">
      <TeamDirectory members={TEAM_MEMBERS} />
    </div>
  );
}