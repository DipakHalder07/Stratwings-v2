"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceDetail } from "@/types/service";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ServicesShowcaseProps {
  services: ServiceDetail[];
}

const HIDDEN_CLIP = "inset(100% 0% 0% 0%)";
const SHOWN_CLIP = "inset(0% 0% 0% 0%)";

/**
 * Service list beside a pinned photo. As each service reaches the reading line, its photo
 * wipes up over the previous one. On mobile every service carries its own photo instead.
 */
export function ServicesShowcase({ services }: ServicesShowcaseProps) {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(
      { isDesktop: "(min-width: 1024px)", reduceMotion: "(prefers-reduced-motion: reduce)" },
      (context) => {
        if (!context.conditions?.isDesktop) return;
        const reduceMotion = Boolean(context.conditions.reduceMotion);
        const photos = gsap.utils.toArray<HTMLElement>("[data-service-photo]", root);
        const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]", root);

        const showPhoto = (activeIdx: number) => {
          photos.forEach((photo, idx) => {
            if (idx === 0) return;
            gsap.to(photo, {
              clipPath: idx <= activeIdx ? SHOWN_CLIP : HIDDEN_CLIP,
              duration: reduceMotion ? 0 : 0.9,
              ease: "power3.inOut",
              overwrite: true,
            });
          });
        };

        rows.forEach((row, idx) => {
          gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 45%",
              end: "bottom 45%",
              onEnter: () => showPhoto(idx),
              onEnterBack: () => showPhoto(idx),
            },
          });
        });
      }
    );

    return () => mm.revert();
  }, [services]);

  return (
    <section ref={rootRef} aria-label="All services" className="bg-white pb-12 md:pb-20">
      <div className="container-editorial lg:grid lg:grid-cols-12 lg:gap-14">
        <div className="hidden lg:order-2 lg:col-span-7 lg:block">
          <div className="sticky top-[max(7rem,calc(50dvh-205px))] aspect-[16/10] w-full overflow-hidden bg-[#141418]">
            {services.map((service, idx) => (
              <div
                key={service.slug}
                data-service-photo
                className="absolute inset-0"
                style={idx > 0 ? { clipPath: HIDDEN_CLIP } : undefined}
              >
                <Image
                  src={service.coverImage.src}
                  alt={service.coverImage.alt}
                  fill
                  loading={idx < 2 ? "eager" : "lazy"}
                  sizes="(min-width: 1440px) 740px, 54vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:order-1 lg:col-span-5 lg:block">
          {services.map((service, idx) => (
            <article
              key={service.slug}
              data-service-row
              className={cn(
                "flex flex-col lg:block lg:pb-14",
                idx > 0 && "border-line lg:border-t lg:pt-14"
              )}
            >
              <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden bg-[#141418] lg:hidden">
                <Image
                  src={service.coverImage.src}
                  alt={service.coverImage.alt}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 1px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <h2 className="font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink lg:text-[42px]">
                <Link href={`/services/${service.slug}`}>{service.title}</Link>
              </h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-pretty text-ink-secondary lg:mt-4 lg:text-[17px]">
                {service.shortSummary}
              </p>
              <ul className="mt-4 mb-5 max-w-[520px] text-[15px] leading-snug lg:mt-5 text-ink">
                {service.deliverables.slice(0, 4).map((item, itemIdx) => (
                  <li
                    key={item}
                    className={cn("border-t border-line py-2.5", itemIdx > 1 && "hidden lg:block")}
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex max-w-[520px] items-center justify-between gap-4">
                <span className="font-display text-[15px] font-semibold text-ink tabular-nums lg:text-base">
                  {service.startingPriceLabel}
                </span>
                <Button asChild variant="primary" size="md" className="shrink-0">
                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`See details: ${service.title}`}
                  >
                    <span>See details</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
