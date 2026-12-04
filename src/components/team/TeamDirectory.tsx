"use client";

import * as React from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, MapPin, Sparkles, X } from "lucide-react";
import type { TeamMember } from "@data/team";
import { Badge } from "@/components/ui/badge";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/utils";

interface TeamDirectoryProps {
  members: TeamMember[];
}

const DEPARTMENTS = [
  "All",
  "Leadership",
  "Creative & Reels",
  "Performance & SEO",
  "Engineering & Design",
] as const;

export function TeamDirectory({ members }: TeamDirectoryProps) {
  const [department, setDepartment] = React.useState<(typeof DEPARTMENTS)[number]>("All");
  const [selected, setSelected] = React.useState<TeamMember | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  React.useEffect(() => {
    if (selected) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [selected, stopScroll, startScroll]);

  const filtered = React.useMemo(
    () =>
      department === "All"
        ? members
        : members.filter((m) => m.department === department),
    [department, members]
  );

  return (
    <div>
      {/* Department filter strip */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Filter team by department" className="flex flex-wrap gap-2">
          {DEPARTMENTS.map((dept) => {
            const active = department === dept;
            return (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDepartment(dept)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-ink text-on-dark"
                    : "border border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink"
                )}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <Badge variant="sample" size="sm">
          Team roster in /data/team.ts — verify names &amp; titles before launch
        </Badge>
      </div>

      {/* Borderless Editorial Team Cards Grid */}
      <div
        data-gsap-stagger-group
        className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((member, index) => (
          <button
            key={member.id}
            type="button"
            data-gsap-stagger-item
            data-cursor="open"
            onClick={() => setSelected(member)}
            className="group flex flex-col text-left cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-subtle">
              <Image
                src={member.photo.src}
                alt={member.photo.alt}
                width={member.photo.width}
                height={member.photo.height}
                loading={index < 3 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-dark/80 px-3 py-1 text-[11px] font-semibold text-on-dark backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                {member.office}
              </span>
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-accent-ink">
                  {member.department}
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-ink transition-colors group-hover:text-accent-ink">
                  {member.name}
                </h2>
                <p className="mt-0.5 text-sm text-ink-secondary">{member.role}</p>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-ink transition-colors group-hover:text-accent-ink">
                <span>View profile</span>
                <ElongatedArrow />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Team Member Detail Modal */}
      <Dialog.Root
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[85] bg-dark/70 backdrop-blur-sm" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed top-1/2 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl focus:outline-none"
          >
            {selected ? (
              <div className="max-h-[88vh] overflow-y-auto" data-lenis-prevent>
                <div className="relative aspect-[16/9] w-full bg-dark">
                  <Image
                    src={selected.photo.src}
                    alt={selected.photo.alt}
                    width={selected.photo.width}
                    height={selected.photo.height}
                    sizes="680px"
                    className="h-full w-full object-cover"
                  />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close member profile"
                      className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark/80 text-on-dark backdrop-blur-sm transition-colors hover:bg-accent hover:text-ink cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accentSoft">{selected.department}</Badge>
                    <Badge variant="outline">{selected.office} Studio</Badge>
                  </div>

                  <Dialog.Title className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {selected.name}
                  </Dialog.Title>
                  <p className="mt-1 text-sm font-medium text-accent-ink">
                    {selected.role}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {selected.bio}
                  </p>

                  <div className="mt-5">
                    <p className="type-eyebrow text-ink-muted">Core Specialties</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selected.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-ink"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-canvas p-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-ink">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Favorite Campaign
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {selected.favoriteCampaign}
                    </p>
                  </div>

                  {selected.linkedinUrl || selected.instagramUrl ? (
                    <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
                      {selected.linkedinUrl ? (
                        <a
                          href={selected.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-dark"
                        >
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {selected.instagramUrl ? (
                        <a
                          href={selected.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-dark"
                        >
                          <span>Instagram</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

