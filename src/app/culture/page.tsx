import { SkeletonImage } from "@/components/shared/SkeletonImage";
import Link from "next/link";
import {
  BEHIND_THE_SHOOT_VIDEOS,
  OFFICE_AND_EVENT_GALLERY,
  ONE_YEAR_PARTY_GALLERY,
  PEOPLE_MILESTONES,
  TEAM_GROUP_PHOTO,
  type PeopleMilestone,
} from "@data/culture";
import { BehindTheShootSection } from "@/components/culture/BehindTheShootSection";
import { getAllMonthlyUpdates } from "@/lib/cms/monthly";
import { cn } from "@/lib/utils";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ClientGallerySection } from "@/components/work/ClientGallerySection";

export const metadata = createPageMetadata({
  title: "Culture & Studio Life",
  description:
    "Life at the Stratwings studio in Siliguri: Employee of the Month, new joiners, work anniversaries, party photos and behind the scenes from our shoots.",
  path: "/culture",
});

function MilestonePanel({ title, people }: { title: string; people: PeopleMilestone[] }) {
  return (
    <div
      data-gsap-stagger-item
      className="rounded-[20px] border border-line bg-white p-6 sm:p-8 lg:p-10"
    >
      <h2 className="type-display-3 text-ink">{title}</h2>
      <ul className="mt-5 divide-y divide-line border-t border-line sm:mt-6">
        {people.map((person) => (
          <li key={person.id} className="py-6 last:pb-0">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="font-display text-lg font-bold text-ink">{person.name}</h3>
              <span className="shrink-0 text-sm font-medium text-accent-ink">
                {person.dateLabel}
              </span>
            </div>
            <p className="mt-1 text-[15px] font-medium text-ink-secondary">{person.role}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">{person.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CulturePage() {
  const monthlyArchive = await getAllMonthlyUpdates();
  const newJoiners = PEOPLE_MILESTONES.filter((p) => p.kind === "new-joiner");
  const anniversaries = PEOPLE_MILESTONES.filter((p) => p.kind === "anniversary");

  return (
    <GsapPageReveal className="bg-canvas">
      <div className="relative isolate -mt-16 overflow-hidden bg-white pt-16 lg:-mt-[67.6px] lg:pt-[67.6px]">
        {/* Soft right-side light blue glow extending behind transparent header */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 78% 36%, rgba(96, 165, 250, 0.30) 0%, rgba(59, 130, 246, 0.16) 44%, rgba(34, 87, 235, 0) 76%)",
            filter: "blur(52px)",
          }}
          className="pointer-events-none absolute -top-24 right-[-8%] -z-10 h-[520px] w-[620px] sm:h-[580px] sm:w-[780px]"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(180deg, rgba(147, 197, 253, 0.36) 0%, rgba(59, 130, 246, 0.18) 50%, rgba(34, 87, 235, 0) 100%)",
            filter: "blur(58px)",
          }}
          className="pointer-events-none absolute -top-24 right-[10%] -z-10 h-[540px] w-[200px] rotate-[34deg] rounded-full sm:w-[240px]"
        />

        <EditorialPageHero
          className="relative z-[1] bg-transparent"
          showHairline={false}
          lines={["Serious about the work.", "Not so serious about us."]}
          subtitle="Inside our Siliguri studio: the wins, the new faces, the cake."
          actions={
            <>
              <Button asChild variant="primary" size="md">
                <Link href="/careers">
                  <span>View Open Roles</span>
                  <ElongatedArrow />
                </Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link href="/team">
                  <span>Meet The Whole Team</span>
                  <ElongatedArrow />
                </Link>
              </Button>
            </>
          }
          aside={
            <div className="relative aspect-[728/570] w-full sm:aspect-[3/2] lg:aspect-[728/570] overflow-hidden rounded-[20px] bg-subtle">
              <SkeletonImage
                src={TEAM_GROUP_PHOTO.src}
                alt={TEAM_GROUP_PHOTO.alt}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 32vw, 92vw"
                className="object-cover object-top"
                skeletonTone="light"
                skeletonSize="md"
              />
            </div>
          }
        />
      </div>

      <ClientGallerySection title="We turned one. There was cake." images={ONE_YEAR_PARTY_GALLERY} />

      {/* Employee of the Month archive (live from /data/monthly/*.json) */}
      <section className="bg-white pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="container-editorial">
          <SectionHeading
            title="Employee of the Month"
            description="The ones who made the rest of us look slow."
            className="mb-8 lg:mb-10"
          />

          {/* Phones: latest month full width, earlier months side by side */}
          <div
            data-gsap-stagger-group
            className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6"
          >
            {monthlyArchive.map((entry, idx) => (
              <article
                key={entry.month}
                data-gsap-stagger-item
                className={cn(idx === 0 && "col-span-2 sm:col-span-1")}
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-subtle">
                  <SkeletonImage
                    src={entry.employeeOfTheMonth.photo.src}
                    alt={entry.employeeOfTheMonth.photo.alt}
                    fill
                    sizes={
                      idx === 0
                        ? "(min-width: 640px) 32vw, 92vw"
                        : "(min-width: 640px) 32vw, 46vw"
                    }
                    className="object-cover object-top"
                    skeletonTone="light"
                    skeletonSize="md"
                  />
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-ink sm:text-xl">
                  {entry.employeeOfTheMonth.name}
                </h3>
                <p className="mt-1 text-sm text-ink-muted sm:text-[15px]">{entry.displayMonth}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* New joiners and work anniversaries */}
      <section className="bg-subtle py-16 md:py-20">
        <div
          data-gsap-stagger-group
          className="container-editorial grid gap-5 lg:grid-cols-2 lg:gap-6"
        >
          <MilestonePanel title="New faces" people={newJoiners} />
          <MilestonePanel title="Still here, still brilliant" people={anniversaries} />
        </div>
      </section>

      {/* Behind the Shoot interactive reel showcase */}
      <BehindTheShootSection items={BEHIND_THE_SHOOT_VIDEOS} />

      {/* Shoot gallery */}
      <ClientGallerySection
        title="On set and on location"
        description="Production stills from our shoots. Tap any photo to see it full size."
        images={OFFICE_AND_EVENT_GALLERY}
      />
    </GsapPageReveal>
  );
}

