import { TEAM_MEMBERS } from "@data/team";
import { createPageMetadata } from "@/lib/seo/metadata";
import { TeamDirectory } from "@/components/team/TeamDirectory";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = createPageMetadata({
  title: "Our Team — Meet The Stratwings Squad",
  description:
    "Meet the creative directors, Reels producers, performance marketers, designers, and Next.js engineers working out of Stratwings's Siliguri and Bangalore studios.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      <EditorialPageHero
        eyebrow="People of Stratwings"
        lines={["Small senior squads.", "Big creative & growth output."]}
        subtitle="Meet the strategists, Reels producers, designers, and full-stack engineers driving results out of our Siliguri and Bangalore studios. Click any profile to explore specialties."
      />

      <section className="pt-4 pb-16 md:pb-24">
        <div className="container-editorial">
          <TeamDirectory members={TEAM_MEMBERS} />
        </div>
      </section>

      <CtaBand
        eyebrow="We're Hiring"
        headline="Think you'd make our Siliguri or Bangalore studio sharper?"
        primaryLabel="View Open Roles"
        primaryHref="/careers"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </GsapPageReveal>
  );
}
