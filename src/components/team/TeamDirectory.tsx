"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { TeamMember } from "@data/team";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface TeamDirectoryProps {
  members: TeamMember[];
}

function LinkedInBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function TeamDirectory({ members }: TeamDirectoryProps) {
  const [selected, setSelected] = React.useState<TeamMember | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  React.useEffect(() => {
    if (selected) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [selected, stopScroll, startScroll]);

  return (
    <section
      aria-labelledby="team-directory-heading"
      className="relative z-[1] bg-white pb-20 pt-14 sm:pb-24 sm:pt-20 md:pb-28 md:pt-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14">
        <h1
          id="team-directory-heading"
          className="text-center font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0E0E11] sm:text-[40px] lg:text-[46px]"
        >
          People behind creating the pixels
        </h1>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 xl:gap-6">
          {members.map((member, index) => (
            <li key={member.id}>
              <article className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-[#E8E4DC]">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View bio for ${member.name}, ${member.role}`}
                  onClick={() => setSelected(member)}
                  className="absolute inset-0 z-0 block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2257EB]"
                >
                  {member.photo ? (
                    <SkeletonImage
                      src={member.photo.src}
                      alt={member.photo.alt}
                      fill
                      loading={index < 4 ? "eager" : "lazy"}
                      skeletonTone="light"
                      skeletonSize="md"
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center border border-black/10 bg-[#F2F3F5] pb-16">
                      <span
                        aria-hidden="true"
                        className="select-none font-display text-[84px] font-bold leading-none tracking-[-0.04em] text-[#0E0E11] sm:text-[96px]"
                      >
                        {member.initialPlaceholder ?? member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </button>

                {/* Frosted Bottom Identity Card (clicks pass through to card dialog button except LinkedIn link) */}
                <div
                  style={{
                    left: "10px",
                    right: "10px",
                    bottom: "10px",
                    backgroundColor: "rgba(24, 24, 28, 0.62)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                  className="pointer-events-none absolute z-10 flex items-center justify-between gap-3 rounded-[8px] border border-white/10 px-4 py-3 text-left"
                >
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-[15px] font-medium leading-[1.3] text-white sm:text-[16px]">
                      {member.name}
                    </h2>
                    <p className="mt-0.5 truncate text-[12px] font-normal leading-[1.35] text-white/80 sm:text-[13px]">
                      {member.role}
                    </p>
                  </div>

                  {member.linkedinUrl ? (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="pointer-events-auto inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-white/95 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <LinkedInBadgeIcon />
                    </a>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* Accessible Team Member Bio Dialog */}
      <Dialog.Root
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />
          {selected ? (
            <Dialog.Content
              data-cursor="native"
              className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] bg-white text-black shadow-2xl focus:outline-none sm:w-[calc(100%-4rem)] md:h-[min(600px,calc(100dvh-4rem))] md:flex-row lg:rounded-[16px]"
            >
              {/* Left Portrait Column (42%) */}
              <div className="relative h-[38dvh] shrink-0 bg-[#E8E4DC] md:h-full md:w-[42%]">
                {selected.photo ? (
                  <SkeletonImage
                    src={selected.photo.src}
                    alt={selected.photo.alt}
                    fill
                    priority
                    loading="eager"
                    skeletonTone="light"
                    skeletonSize="md"
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#F2F3F5]">
                    <span
                      aria-hidden="true"
                      className="select-none font-display text-[108px] font-bold leading-none tracking-[-0.04em] text-[#0E0E11]"
                    >
                      {selected.initialPlaceholder ?? selected.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Narrative Column (58%) */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:p-8 md:flex md:flex-col lg:p-12">
                <div className="md:my-auto">
                  <Dialog.Title className="pr-10 font-display text-[26px] font-bold leading-[1.15] text-black sm:text-[36px] lg:text-[44px]">
                    {selected.name}
                  </Dialog.Title>
                  <Dialog.Description className="mt-2 text-sm uppercase leading-[1.4] tracking-[0.05em] text-black/70 sm:mt-3 sm:text-base">
                    {selected.role}
                  </Dialog.Description>
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.6] text-black sm:mt-6 sm:text-base">
                    <p>{selected.bio}</p>
                    <p className="text-black/70">
                      Studio: {selected.office} · {selected.specialties.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Static Close Button */}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="absolute right-3 top-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-black shadow-md hover:bg-black hover:text-white sm:right-4 sm:top-4"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </Dialog.Content>
          ) : null}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
