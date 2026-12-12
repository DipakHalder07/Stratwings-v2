"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { useWorkRouteTransition } from "@/components/motion/WorkRouteTransition";
import type { ClientCaseStudy } from "@/types/client";
import type { IndustryItem } from "@/types/home";
import type { ServiceDetail } from "@/types/service";
import type { IndustrySlug, ServiceSlug } from "@/types/common";

type WorkTab = "casestudy" | "daily-creativity";

interface PortfolioExplorerProps {
  clients: ClientCaseStudy[];
  industries: IndustryItem[];
  services: ServiceDetail[];
}

interface DailyCreativeItem {
  id: string;
  clientSlug: string;
  clientName: string;
  title: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

/** Strips redundant leading `"Brand Name: "` prefix so the bold brand line isn't repeated. */
function formatHeadline(headline: string, clientName: string): string {
  const escaped = clientName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stripped = headline.replace(new RegExp(`^${escaped}\\s*:\\s*`, "i"), "").trim();
  if (!stripped) return headline;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

export function PortfolioExplorer({
  clients,
  industries,
  services,
}: PortfolioExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const transition = useWorkRouteTransition();

  const activeTab: WorkTab =
    searchParams.get("type") === "daily-creativity" ? "daily-creativity" : "casestudy";
  const activeIndustry = (searchParams.get("industry") || "all") as IndustrySlug | "all";
  const activeService = (searchParams.get("service") || "all") as ServiceSlug | "all";

  const serviceTitleMap = React.useMemo(
    () => new Map(services.map((s) => [s.slug, s.shortTitle])),
    [services]
  );

  const filteredClients = React.useMemo(() => {
    return clients.filter((client) => {
      const matchIndustry = activeIndustry === "all" || client.industry === activeIndustry;
      const matchService =
        activeService === "all" || client.services.includes(activeService);
      return matchIndustry && matchService;
    });
  }, [clients, activeIndustry, activeService]);

  const dailyCreatives = React.useMemo<DailyCreativeItem[]>(() => {
    const seenImages = new Set<string>();
    const items: DailyCreativeItem[] = [];

    for (const client of filteredClients) {
      for (const post of client.bestPosts) {
        if (seenImages.has(post.image.src)) continue;
        seenImages.add(post.image.src);
        items.push({
          id: post.id,
          clientSlug: client.slug,
          clientName: client.name,
          title: post.title,
          image: post.image,
        });
      }
    }

    return items;
  }, [filteredClients]);

  const updateWorkTab = (nextTab: WorkTab) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextTab === "casestudy") {
      params.delete("type");
    } else {
      params.set("type", "daily-creativity");
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const resetAllFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("industry");
    params.delete("service");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const hasActiveFacet = activeIndustry !== "all" || activeService !== "all";
  const activeIndustryName =
    industries.find((i) => i.slug === activeIndustry)?.name ?? activeIndustry;
  const isDaily = activeTab === "daily-creativity";

  return (
    <GsapPageReveal className="bg-white text-black">
      {/* Minimal Editorial Title Matching Live Reference */}
      <section className="relative z-[1] flex flex-col items-start bg-white p-[5%]">
        <div className="overflow-hidden">
          <h1
            data-gsap-line
            className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            {isDaily ? "Our Work Is Bringing Ideas To Life" : "Explore Our Latest Work"}
          </h1>
        </div>
      </section>

      {/* Minimal Right-Aligned Work Type Switcher */}
      <div className="relative z-[1] bg-white px-[5%]">
        <nav
          aria-label="Work type"
          className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-4"
        >
          {hasActiveFacet ? (
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#3F3F46]">
              <span>
                Showing{" "}
                <strong className="font-semibold text-black tabular-nums">
                  {isDaily ? dailyCreatives.length : filteredClients.length}
                </strong>{" "}
                {isDaily ? "creatives" : filteredClients.length === 1 ? "casestudy" : "casestudies"}
                {activeIndustry !== "all" ? ` in ${activeIndustryName}` : ""}
                {activeService !== "all"
                  ? ` · ${serviceTitleMap.get(activeService) ?? activeService}`
                  : ""}
              </span>
              <button
                type="button"
                onClick={resetAllFilters}
                className="font-medium text-black underline underline-offset-4 cursor-pointer"
              >
                Show all
              </button>
            </div>
          ) : null}

          <ul className="flex flex-wrap items-center gap-2 sm:ml-auto sm:gap-2.5">
            <li>
              <Link
                href="/work/videos"
                className="inline-flex items-center justify-center rounded-full bg-[#F4F4F6] px-5 py-2 text-xs font-medium leading-[1.4] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black sm:text-sm"
              >
                Videos
              </Link>
            </li>
            <li>
              <button
                type="button"
                aria-pressed={isDaily}
                onClick={() => updateWorkTab("daily-creativity")}
                className={
                  isDaily
                    ? "inline-flex items-center justify-center rounded-full bg-black px-5 py-2 text-xs font-medium leading-[1.4] text-white cursor-pointer sm:text-sm"
                    : "inline-flex items-center justify-center rounded-full bg-[#F4F4F6] px-5 py-2 text-xs font-medium leading-[1.4] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black cursor-pointer sm:text-sm"
                }
              >
                Daily Creativity
              </button>
            </li>
            <li>
              <Link
                href="/work/websites"
                className="inline-flex items-center justify-center rounded-full bg-[#F4F4F6] px-5 py-2 text-xs font-medium leading-[1.4] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black sm:text-sm"
              >
                Websites
              </Link>
            </li>
            <li>
              <Link
                href="/work/brand-posts"
                className="inline-flex items-center justify-center rounded-full bg-[#F4F4F6] px-5 py-2 text-xs font-medium leading-[1.4] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black sm:text-sm"
              >
                Brand &amp; Posts
              </Link>
            </li>
            <li>
              <button
                type="button"
                aria-pressed={!isDaily}
                onClick={() => updateWorkTab("casestudy")}
                className={
                  !isDaily
                    ? "inline-flex items-center justify-center rounded-full bg-black px-5 py-2 text-xs font-medium leading-[1.4] text-white cursor-pointer sm:text-sm"
                    : "inline-flex items-center justify-center rounded-full bg-[#F4F4F6] px-5 py-2 text-xs font-medium leading-[1.4] text-[#3F3F46] hover:bg-[#EAEAEF] hover:text-black cursor-pointer sm:text-sm"
                }
              >
                Casestudy
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Borderless 3-Column Portfolio Grid */}
      <section
        aria-label={isDaily ? "Daily creativity" : "Case studies"}
        className="relative z-[1] bg-white px-[5%] pb-[5%]"
      >
        {isDaily ? (
          dailyCreatives.length > 0 ? (
            <ul
              data-gsap-stagger-group
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {dailyCreatives.map((item, idx) => (
                <li
                  key={item.id}
                  data-gsap-stagger-item
                  className="sm:px-[5px] sm:py-2.5"
                >
                  <Link
                    href={`/work/${item.clientSlug}`}
                    data-cursor-text="View Now"
                    className="block text-black"
                  >
                    <span className="relative block overflow-hidden rounded-[10px] bg-[#e6e5e5]">
                      <SkeletonImage
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        loading={idx < 3 ? "eager" : "lazy"}
                        skeletonTone="light"
                        skeletonSize="md"
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="aspect-square h-auto w-full rounded-[10px] object-cover"
                      />
                    </span>
                    <h2 className="mt-2.5 text-sm font-normal leading-[1.2] text-black sm:leading-[1.4] min-[1440px]:text-base min-[1800px]:text-[22px]">
                      {item.clientName}: {item.title}
                    </h2>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyWorkState onReset={resetAllFilters} />
          )
        ) : filteredClients.length > 0 ? (
          <ul
            data-gsap-stagger-group
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredClients.map((client, idx) => (
              <li
                key={client.slug}
                data-gsap-stagger-item
                className="px-0 py-0 sm:px-[5px] sm:py-2.5"
              >
                <Link
                  href={`/work/${client.slug}`}
                  data-cursor-text="View Casestudy"
                  onClick={(e) => {
                    if (!transition || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    const box = e.currentTarget.querySelector("[data-work-card-media]");
                    const r = box?.getBoundingClientRect();
                    if (!r) return;
                    e.preventDefault();
                    transition.startWorkTransition({
                      href: `/work/${client.slug}`,
                      posterSrc: client.coverImage.src,
                      rect: { top: r.top, left: r.left, width: r.width, height: r.height },
                    });
                  }}
                  className="block text-black"
                >
                  <span
                    data-work-card-media
                    className="relative block overflow-hidden rounded-[10px] bg-[#e6e5e5]"
                  >
                    <SkeletonImage
                      src={client.coverImage.src}
                      alt={client.coverImage.alt}
                      width={client.coverImage.width}
                      height={client.coverImage.height}
                      loading={idx < 3 ? "eager" : "lazy"}
                      skeletonTone="light"
                      skeletonSize="md"
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="aspect-video h-auto w-full rounded-[10px] object-cover"
                    />
                  </span>
                  <p className="mt-2.5 text-sm font-bold leading-[1.2] text-black sm:text-base sm:leading-[1.6]">
                    {client.name}
                  </p>
                  <h2 className="mt-2.5 text-sm font-normal leading-[1.2] text-black sm:leading-[1.4] min-[1440px]:text-base min-[1800px]:text-[22px]">
                    {formatHeadline(client.headlineResult, client.name)}
                  </h2>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyWorkState onReset={resetAllFilters} />
        )}
      </section>
    </GsapPageReveal>
  );
}

function EmptyWorkState({ onReset }: { onReset: () => void }) {
  return (
    <div className="border-t border-[#bdbdbd] py-16 text-center">
      <h2 className="text-lg font-bold text-black">
        No case studies match this filter yet
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#3F3F46]">
        Reset the active filter to browse all StratWings case studies and creative campaigns.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center justify-center rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 py-3.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer"
      >
        Show All Work
      </button>
    </div>
  );
}
