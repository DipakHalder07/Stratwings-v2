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
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = createPageMetadata({
  title: "Culture & Life at Stratwings",
  description:
    "Explore Stratwings studio culture across Siliguri and Bangalore: Employee of the Month archive, new joiners, work anniversaries, and shoot behind-the-scenes.",
  path: "/culture",
});

export default async function CulturePage() {
  const monthlyArchive = await getAllMonthlyUpdates();
  const newJoiners = PEOPLE_MILESTONES.filter((p) => p.kind === "new-joiner");
  const anniversaries = PEOPLE_MILESTONES.filter((p) => p.kind === "anniversary");

  return (
    <GsapPageReveal className="bg-canvas">
      <EditorialPageHero
        lines={["High craft, fast feedback,", "and celebrating our people."]}
        subtitle="Great work only comes from curious teams who enjoy building together. Here is how we recognize standout sprints, welcome new talent, and celebrate milestones across Siliguri and Bangalore."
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

      {/* Employee of the Month Multi-Month Archive (live from /data/monthly/*.json) */}
      <section className="border-b border-line bg-surface py-16 md:py-24">
        <div className="container-editorial">
          <SectionHeading
            title="Employee of the Month Archive"
            description="Updated monthly across our Siliguri and Bangalore studios, recognizing the strategists, editors, designers, and engineers setting new craft benchmarks."
            className="mb-10"
          />

          <div data-gsap-stagger-group className="grid gap-8 md:grid-cols-3">
            {monthlyArchive.map((entry, idx) => (
              <article
                key={entry.month}
                data-gsap-stagger-item
                className="flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-subtle">
                  <Image
                    src={entry.employeeOfTheMonth.photo.src}
                    alt={entry.employeeOfTheMonth.photo.alt}
                    width={entry.employeeOfTheMonth.photo.width}
                    height={entry.employeeOfTheMonth.photo.height}
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">
                      {entry.employeeOfTheMonth.name}
                    </h3>
                    <span className="mt-1 block text-xs font-semibold text-accent-ink">
                      {entry.displayMonth} · {entry.employeeOfTheMonth.office} Studio
                    </span>
                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {entry.employeeOfTheMonth.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {entry.employeeOfTheMonth.citation}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-muted">
                    <span>
                      Case Study:{" "}
                      <Link
                        href={`/work/${entry.clientOfTheMonth.slug}`}
                        className="font-semibold text-ink hover:text-accent-ink"
                      >
                        {entry.clientOfTheMonth.name}
                      </Link>
                    </span>
                    <Link
                      href={
                        entry.month === "2026-11"
                          ? "/month-in-a-nutshell/november-edition"
                          : entry.month === "2026-10"
                            ? "/month-in-a-nutshell/october-edition"
                            : entry.month === "2026-09"
                              ? "/month-in-a-nutshell/september-edition"
                              : "/month-in-a-nutshell"
                      }
                      className="font-semibold text-ink hover:text-accent-ink"
                    >
                      Month Spotlight →
                    </Link>
                  </div>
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

      <CtaBand
        headline="Want your name on next quarter's highlight reel?"
        description="We're always meeting sharp editors, designers, performance marketers, and engineers in Siliguri and Bangalore."
        primaryLabel="Explore Careers"
        primaryHref="/careers"
        secondaryLabel="Say Hello"
        secondaryHref="/contact"
      />
    </GsapPageReveal>
  );
}

