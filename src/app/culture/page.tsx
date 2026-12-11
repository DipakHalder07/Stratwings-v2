import Image from "next/image";
import Link from "next/link";
import { Award, Sparkles, UserPlus } from "lucide-react";
import { OFFICE_AND_EVENT_GALLERY, PEOPLE_MILESTONES } from "@data/culture";
import { getAllMonthlyUpdates } from "@/lib/cms/monthly";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialPageHero } from "@/components/shared/EditorialPageHero";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ClientGallerySection } from "@/components/work/ClientGallerySection";

export const metadata = createPageMetadata({
  title: "Culture & Life at Stratwings",
  description:
    "Explore Stratwings studio culture in Siliguri: Employee of the Month archive, new joiners, work anniversaries, and shoot behind-the-scenes.",
  path: "/culture",
});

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
          lines={["High craft, fast feedback,", "and celebrating our people."]}
          subtitle="Great work only comes from curious teams who enjoy building together. Here is how we recognize standout sprints, welcome new talent, and celebrate milestones at our Siliguri studio."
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
        />
      </div>

      {/* Employee of the Month Multi-Month Archive (live from /data/monthly/*.json) */}
      <section className="border-b border-line bg-white py-16 md:py-24">
        <div className="container-editorial">
          <SectionHeading
            title="Employee of the Month Archive"
            description="Recognizing the strategists, editors, designers, and engineers setting new craft benchmarks each month at our Siliguri studio."
            className="mb-10 lg:mb-12"
          />

          <div
            data-gsap-stagger-group
            className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-7"
          >
            {monthlyArchive.map((entry, idx) => (
              <article
                key={entry.month}
                data-gsap-stagger-item
                className="flex flex-col"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#F2F3F5]">
                  <Image
                    src={entry.employeeOfTheMonth.photo.src}
                    alt={entry.employeeOfTheMonth.photo.alt}
                    fill
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 92vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-[18px] font-bold leading-snug text-black sm:text-[19px]">
                    {entry.employeeOfTheMonth.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#66666E]">
                    {entry.displayMonth}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* New Joiners & Work Anniversaries */}
      <section className="border-b border-line bg-canvas py-16 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-2">
          {/* New Joiners */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-accent-ink" aria-hidden="true" />
              <h2 className="type-display-3 text-ink">Welcome Aboard · New Joiners</h2>
            </div>
            <div className="space-y-4">
              {newJoiners.map((person) => (
                <div
                  key={person.id}
                  className="rounded-2xl border border-line bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accentSoft">{person.dateLabel}</Badge>
                    <span className="text-xs font-semibold text-ink-muted">
                      {person.office}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">
                    {person.name}
                  </h3>
                  <p className="text-xs font-medium text-accent-ink">{person.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {person.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Work Anniversaries */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Award className="h-5 w-5 text-accent-ink" aria-hidden="true" />
              <h2 className="type-display-3 text-ink">Work Anniversaries</h2>
            </div>
            <div className="space-y-4">
              {anniversaries.map((person) => (
                <div
                  key={person.id}
                  className="rounded-2xl border border-line bg-dark p-6 text-on-dark"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {person.dateLabel}
                    </Badge>
                    <span className="text-xs font-semibold text-on-dark-muted">
                      {person.office}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-on-dark">
                    {person.name}
                  </h3>
                  <p className="text-xs font-medium text-accent-on-dark">{person.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
                    {person.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event & Shoot Gallery */}
      <ClientGallerySection
        title="Studio events, late-night edits & production days."
        images={OFFICE_AND_EVENT_GALLERY}
      />
    </GsapPageReveal>
  );
}

