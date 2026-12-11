import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";

export const metadata = createPageMetadata({
  title: "Our Team | Stratwings Studio Squad",
  description:
    "Meet the film directors, cinematographers, editors, 3D CGI artists, designers, and strategists working out of Stratwings's Siliguri studio.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <div className="bg-white text-black">
      <TeamDirectory members={TEAM_MEMBERS} />
    </div>
  );
}
