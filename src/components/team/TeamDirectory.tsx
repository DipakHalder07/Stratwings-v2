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

export function TeamDirectory({ members }: TeamDirectoryProps) {
  const [selected, setSelected] = React.useState<TeamMember | null>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  React.useEffect(() => {
    if (selected) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [selected, stopScroll, startScroll]);

  return (
    <section aria-label="Team" className="relative z-[1] bg-white py-16 sm:py-20 md:py-32">
      <div className="mx-auto w-[86%] max-w-[90rem] px-[5%] pb-[5%] sm:w-[90%]">
        <ul className="grid grid-cols-2 gap-x-[14px] gap-y-[35px] md:grid-cols-3 lg:gap-x-[1vw] lg:gap-y-[2.5vw]">
          {members.map((member, index) => (
            <li key={member.id}>
              <button
                type="button"
                aria-haspopup="dialog"
                data-cursor-text={member.name}
                onClick={() => setSelected(member)}
                className="flex w-full flex-col items-start text-left text-black cursor-pointer"
              >
                <div className="relative w-full overflow-hidden rounded-[14px] bg-[#e6e5e5] pt-[100%] sm:pt-[120%] lg:rounded-[1vw]">
                  <div className="absolute inset-0 rounded-[14px] lg:rounded-[1vw]">
                    <SkeletonImage
                      src={member.photo.src}
                      alt={member.name}
                      fill
                      loading={index < 3 ? "eager" : "lazy"}
                      skeletonTone="light"
                      skeletonSize="md"
                      sizes="(min-width: 768px) 30vw, 45vw"
                      className="rounded-[14px] object-cover object-top grayscale lg:rounded-[1vw]"
                    />
                  </div>
                </div>

                <p className="mt-[14px] text-[14px] font-semibold leading-[1.2] text-black sm:text-[18px] lg:mt-[1vw] xl:text-[24px] xl:leading-[1.54]">
                  {member.name}
                </p>
                <p className="pt-[5px] text-xs capitalize leading-[1.2] text-black sm:text-sm sm:leading-[1.4]">
                  {member.role}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Schbang-Matched Accessible Team Member Bio Dialog */}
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
              className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[14px] bg-white text-black shadow-2xl focus:outline-none sm:w-[calc(100%-4rem)] md:h-[min(600px,calc(100dvh-4rem))] md:flex-row lg:rounded-[1vw]"
            >
              {/* Left Portrait Column (42%) */}
              <div className="relative h-[38dvh] shrink-0 bg-black/5 md:h-full md:w-[42%]">
                <SkeletonImage
                  src={selected.photo.src}
                  alt={selected.name}
                  fill
                  priority
                  loading="eager"
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top grayscale"
                />
              </div>

              {/* Right Narrative Column (58%) */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:p-8 md:flex md:flex-col lg:p-12">
                <div className="md:my-auto">
                  <Dialog.Title className="pr-10 text-[26px] font-bold leading-[1.15] text-black sm:text-[36px] lg:text-[44px]">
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
                  className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-black shadow-md hover:bg-black hover:text-white cursor-pointer sm:right-4 sm:top-4"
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
