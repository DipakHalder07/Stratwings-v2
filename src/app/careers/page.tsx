import { OPEN_ROLES } from "@data/careers";
import { AGENCY_SHOWREEL } from "@data/home";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { CareersClientSection } from "@/components/careers/CareersClientSection";

export const metadata = createPageMetadata({
  title: "Careers at Stratwings — Siliguri & Bangalore",
  description:
    "Join Stratwings's creative, Reels production, performance marketing, and Next.js engineering squads in Siliguri and Bangalore. Apply online with your resume.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <GsapPageReveal className="bg-canvas">
      {/* Bold Editorial Hero modeled after crisp studio careers rhythm */}
      <EditorialPageHero
        lines={["Taking bold regional & Indian", "creative talent to the next level."]}
        subtitle="Zero bureaucratic ladders. Direct creative ownership, real on-location shoots, and performance budgets where great ideas win immediately."
        showHairline={false}
        actions={
          <Button asChild variant="primary" size="lg">
            <a href="#openings">
              <span>See All Openings</span>
              <ElongatedArrow />
            </a>
          </Button>
        }
      />

      {/* Studio Film Showcase (Real StratWings Team Session + Commercial Production Film) */}
      <section className="pb-16 md:pb-24">
        <div className="container-editorial">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div
              data-gsap-clip
              className="overflow-hidden rounded-[2rem] border border-line bg-dark lg:col-span-8"
            >
              <VideoPlayer
                video={{
                  ...AGENCY_SHOWREEL,
                  title: "Inside StratWings — Commercial Production & Creative Direction",
                }}
                aspectRatio="16/9"
                autoPlayMutedLoop
                priority
                className="h-full rounded-[inherit] border-0"
              />
            </div>

            <div
              data-gsap-clip
              className="overflow-hidden rounded-[2rem] border border-line bg-dark lg:col-span-4"
            >
              <VideoPlayer
                video={{
                  id: "stratwings-team-session",
                  title: "StratWings Studio Team Session",
                  url: "https://www.stratwings.com/assets/video/team-session.mp4",
                  provider: "mp4",
                  poster: {
                    src: "/images/real/team-session-poster.png",
                    alt: "StratWings creative studio team session highlight reel",
                    width: 1080,
                    height: 1920,
                  },
                  viewsLabel: "Studio Session",
                }}
                aspectRatio="9/16"
                playOnHover
                priority
                className="mx-auto h-full max-h-[540px] rounded-[inherit] border-0"
              />
            </div>
          </div>

          {/* Centered Bold Manifesto + 3 Studio Principle Cards */}
          <div data-gsap-reveal className="mx-auto mt-16 max-w-3xl text-center md:mt-20">
            <h2 className="type-display-2 text-ink">
              Have you got what it takes to build brands that soar?
            </h2>
            <p className="type-lead mt-3 text-ink-secondary">
              Check out how our Siliguri and Bangalore teams work. If this matches how
              you like to build, apply directly below.
            </p>
          </div>

          <div
            data-gsap-stagger-group
            className="mt-10 grid gap-5 sm:grid-cols-3"
          >
            {[
              {
                index: "01",
                title: "Fast Ownership",
                desc: "Ship real client shoots, Reels, websites, and live campaigns in week one—not internal slide decks.",
              },
              {
                index: "02",
                title: "Two Vibrant Cities",
                desc: "Work from our Siliguri creative studio or Bangalore growth hub with hybrid flexibility.",
              },
              {
                index: "03",
                title: "Craft & Upskilling",
                desc: "Monthly creative teardowns, in-house cinema gear access, and cross-discipline mentoring.",
              },
            ].map((perk) => (
              <div
                key={perk.title}
                data-gsap-stagger-item
                className="rounded-3xl border border-[#0E0E11]/10 bg-gradient-to-b from-white to-[#F8F6F0] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_-28px_rgba(14,14,17,0.09)] hover:border-[#0E0E11]/30"
              >
                <span className="font-display text-sm font-bold text-accent-ink tabular-nums">
                  {perk.index}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="openings" className="border-t border-line py-16 md:py-22">
        <div className="container-editorial">
          <CareersClientSection roles={OPEN_ROLES} />
        </div>
      </section>
    </GsapPageReveal>
  );
}
