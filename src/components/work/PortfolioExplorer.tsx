"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  BRAND_POST_PORTFOLIO,
  COMMERCIAL_VIDEOS,
  VERTICAL_REELS_PORTFOLIO,
  WEBSITE_PORTFOLIO,
} from "@data/portfolios";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Lightbox } from "@/components/shared/Lightbox";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { useWorkRouteTransition } from "@/components/motion/WorkRouteTransition";
import {
  CUETONE_BENTO_PATTERN,
  CuetoneFeedCard,
  type CuetoneCardSourceRect,
} from "@/components/work/CuetoneFeedCard";
import {
  getReelFeedMeta,
  packCuetoneBento,
  type BentoOrientation,
} from "@/components/work/cuetone-bento";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import { workTabButtonClass } from "@/components/work/WorkSubNav";
import type { ClientCaseStudy } from "@/types/client";
import type { IndustryItem } from "@/types/home";
import type { ServiceDetail } from "@/types/service";
import type {
  IndustrySlug,
  MediaAsset,
  ServiceSlug,
  VideoAsset,
} from "@/types/common";

type WorkTab = "all" | "daily-creativity" | "casestudy";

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
  image: MediaAsset;
}

type MixedWorkItem =
  | {
      id: string;
      kind: "video";
      orientation: BentoOrientation;
      title: string;
      tag: string;
      ctaLabel: string;
      video: VideoAsset;
      clientName: string;
    }
  | {
      id: string;
      kind: "photo";
      orientation: BentoOrientation;
      title: string;
      tag: string;
      ctaLabel: string;
      image: MediaAsset;
      slides: MediaAsset[];
    };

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

  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    clientName: string;
    originRect: SourceRect;
  } | null>(null);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const activeIndustry = (searchParams.get("industry") || "all") as IndustrySlug | "all";
  const activeService = (searchParams.get("service") || "all") as ServiceSlug | "all";
  const hasActiveFacet = activeIndustry !== "all" || activeService !== "all";

  const typeParam = searchParams.get("type");
  const activeTab: WorkTab =
    typeParam === "daily-creativity"
      ? "daily-creativity"
      : typeParam === "casestudy" || hasActiveFacet
        ? "casestudy"
        : "all";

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

  // Collect up to 4 clean non-cover stills per client slug for live carousel progress bars
  const clientStillsBySlug = React.useMemo(() => {
    const map = new Map<string, MediaAsset[]>();
    for (const client of clients) {
      const seen = new Set<string>();
      const stills: MediaAsset[] = [];
      const candidates: MediaAsset[] = [
        ...client.photoshootGallery,
        ...client.bestPosts.map((p) => p.image),
        ...client.stories.map((s) => s.media),
      ];
      for (const img of candidates) {
        if (img.src.includes("-cover.") || seen.has(img.src)) continue;
        seen.add(img.src);
        stills.push(img);
        if (stills.length >= 4) break;
      }
      map.set(client.slug, stills);
    }
    return map;
  }, [clients]);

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

  // "All" tab combines Commercial Films + Vertical Reels + Brand & Posts + Websites in one unified top bento grid
  const packedAllWork = React.useMemo(() => {
    const seenSrc = new Set<string>();
    const seenVideoUrl = new Set<string>();

    const buildSlides = (primary: MediaAsset, caseStudyHref?: string): MediaAsset[] => {
      const slug = caseStudyHref?.replace("/work/", "");
      const extras = (slug ? clientStillsBySlug.get(slug) : undefined) ?? [];
      const merged: MediaAsset[] = [primary];
      for (const extra of extras) {
        if (extra.src !== primary.src && merged.length < 4) {
          merged.push(extra);
        }
      }
      return merged;
    };

    const filmItems: MixedWorkItem[] = [];
    for (const item of COMMERCIAL_VIDEOS) {
      if (seenSrc.has(item.video.poster.src) || seenVideoUrl.has(item.video.url)) continue;
      seenSrc.add(item.video.poster.src);
      seenVideoUrl.add(item.video.url);
      filmItems.push({
        id: item.id,
        kind: "video",
        orientation: "landscape",
        title: item.title,
        tag: item.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        ctaLabel: "Watch Film",
        video: item.video,
        clientName: item.client,
      });
    }

    const reelItems: MixedWorkItem[] = [];
    for (const reel of VERTICAL_REELS_PORTFOLIO) {
      if (seenSrc.has(reel.poster.src) || seenVideoUrl.has(reel.url)) continue;
      seenSrc.add(reel.poster.src);
      seenVideoUrl.add(reel.url);
      const meta = getReelFeedMeta(reel);
      reelItems.push({
        id: `all-${reel.id}`,
        kind: "video",
        orientation: "portrait",
        title: meta.title,
        tag: meta.tag,
        ctaLabel: "Watch Reel",
        video: reel,
        clientName: meta.clientName,
      });
    }

    const brandPostItems: MixedWorkItem[] = [];
    for (const post of BRAND_POST_PORTFOLIO) {
      if (post.src.includes("-cover.") || seenSrc.has(post.src)) continue;
      seenSrc.add(post.src);
      const primary: MediaAsset = {
        src: post.src,
        alt: post.alt,
        width: post.width,
        height: post.height,
      };
      brandPostItems.push({
        id: `all-${post.id}`,
        kind: "photo",
        orientation: post.height > post.width ? "portrait" : "landscape",
        title: post.title,
        tag: post.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        ctaLabel: "View Creative",
        image: primary,
        slides: buildSlides(primary, post.caseStudyHref),
      });
      if (brandPostItems.length >= 4) break;
    }

    const websiteItems: MixedWorkItem[] = [];
    for (const site of WEBSITE_PORTFOLIO) {
      if (seenSrc.has(site.image.src)) continue;
      seenSrc.add(site.image.src);
      websiteItems.push({
        id: `all-${site.id}`,
        kind: "photo",
        orientation: "landscape",
        title: site.title,
        tag: site.brand.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        ctaLabel: "Preview Build",
        image: site.image,
        slides: buildSlides(site.image, site.caseStudyHref),
      });
      if (websiteItems.length >= 3) break;
    }

    // Round-robin media types before packing into balanced landscape + portrait 12-col bento rows
    const interleaved: MixedWorkItem[] = [];
    const maxLen = Math.max(
      filmItems.length,
      reelItems.length,
      brandPostItems.length,
      websiteItems.length
    );
    for (let i = 0; i < maxLen; i++) {
      if (filmItems[i]) interleaved.push(filmItems[i]!);
      if (reelItems[i]) interleaved.push(reelItems[i]!);
      if (brandPostItems[i]) interleaved.push(brandPostItems[i]!);
      if (websiteItems[i]) interleaved.push(websiteItems[i]!);
    }

    return packCuetoneBento(interleaved, { includeFourPortraitRow: true });
  }, [clientStillsBySlug]);

  const allPhotoAssets = React.useMemo<MediaAsset[]>(() => {
    if (activeTab === "daily-creativity") {
      return dailyCreatives.map((d) => d.image);
    }
    return packedAllWork
      .map((entry) => entry.item)
      .filter((item): item is Extract<MixedWorkItem, { kind: "photo" }> => item.kind === "photo")
      .map((item) => item.image);
  }, [activeTab, dailyCreatives, packedAllWork]);

  const resetAllFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("industry");
    params.delete("service");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const activeIndustryName =
    industries.find((i) => i.slug === activeIndustry)?.name ?? activeIndustry;

  const headingByTab: Record<WorkTab, string> = {
    all: "Films, Campaigns & Creative Craft",
    "daily-creativity": "Our Work Is Bringing Ideas To Life",
    casestudy: "Explore Our Latest Work",
  };

  return (
    <GsapPageReveal className="bg-white text-black">
      {/* Minimal Editorial Title */}
      <section className="relative z-[1] flex flex-col items-start bg-white p-[5%]">
        <div className="overflow-hidden">
          <h1
            data-gsap-line
            className="text-[24px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            {headingByTab[activeTab]}
          </h1>
        </div>
      </section>

      {/* Consistent Left-Aligned Work Navigation Bar */}
      <div className="relative z-[1] bg-white px-[5%]">
        <nav
          aria-label="Work type"
          className="flex flex-col gap-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-4"
        >
          <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <li>
              <Link
                href="/work"
                scroll={false}
                aria-current={activeTab === "all" ? "page" : undefined}
                className={workTabButtonClass(activeTab === "all")}
              >
                All
              </Link>
            </li>
            <li>
              <Link
                href="/work/videos"
                className={workTabButtonClass(false)}
              >
                Videos
              </Link>
            </li>
            <li>
              <Link
                href="/work?type=daily-creativity"
                scroll={false}
                aria-current={activeTab === "daily-creativity" ? "page" : undefined}
                className={workTabButtonClass(activeTab === "daily-creativity")}
              >
                Daily Creativity
              </Link>
            </li>
            <li>
              <Link
                href="/work/websites"
                className={workTabButtonClass(false)}
              >
                Websites
              </Link>
            </li>
            <li>
              <Link
                href="/work/brand-posts"
                className={workTabButtonClass(false)}
              >
                Brand &amp; Posts
              </Link>
            </li>
            <li>
              <Link
                href="/work?type=casestudy"
                scroll={false}
                aria-current={activeTab === "casestudy" ? "page" : undefined}
                className={workTabButtonClass(activeTab === "casestudy")}
              >
                Casestudy
              </Link>
            </li>
          </ul>

          {hasActiveFacet && activeTab === "casestudy" ? (
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#3F3F46]">
              <span>
                Showing{" "}
                <strong className="font-semibold text-black tabular-nums">
                  {filteredClients.length}
                </strong>{" "}
                {filteredClients.length === 1 ? "casestudy" : "casestudies"}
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
        </nav>
      </div>

      {/* Active Work View */}
      <section
        aria-label={headingByTab[activeTab]}
        className="relative z-[1] bg-white px-[5%] pb-[5%]"
      >
        {activeTab === "all" ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
            {packedAllWork.map(({ item, spanClass }, idx) => (
              <CuetoneFeedCard
                key={item.id}
                title={item.title}
                tag={item.tag}
                kind={item.kind}
                ctaLabel={item.ctaLabel}
                orientation={item.orientation}
                slides={item.kind === "photo" ? item.slides : undefined}
                imageSrc={item.kind === "video" ? item.video.poster.src : item.image.src}
                imageAlt={item.kind === "video" ? item.video.poster.alt : item.image.alt}
                imageWidth={
                  item.kind === "video" ? item.video.poster.width : item.image.width
                }
                imageHeight={
                  item.kind === "video" ? item.video.poster.height : item.image.height
                }
                videoUrl={item.kind === "video" ? item.video.url : undefined}
                spanClass={spanClass}
                priority={idx < 4}
                onSelect={(rect: CuetoneCardSourceRect) => {
                  if (item.kind === "video") {
                    setActiveFilm({
                      video: item.video,
                      clientName: item.clientName,
                      originRect: rect,
                    });
                  } else {
                    const photoIdx = allPhotoAssets.findIndex(
                      (img) => img.src === item.image.src
                    );
                    setLightboxIndex(photoIdx >= 0 ? photoIdx : 0);
                  }
                }}
              />
            ))}
          </ul>
        ) : activeTab === "daily-creativity" ? (
          dailyCreatives.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
              {dailyCreatives.map((item, idx) => (
                <CuetoneFeedCard
                  key={item.id}
                  title={item.title}
                  tag={item.clientName.toLowerCase().replace(/[^a-z0-9]+/g, "")}
                  kind="photo"
                  ctaLabel="View Creative"
                  slides={[
                    item.image,
                    ...((clientStillsBySlug.get(item.clientSlug) ?? [])
                      .filter((s) => s.src !== item.image.src)
                      .slice(0, 3)),
                  ]}
                  imageSrc={item.image.src}
                  imageAlt={item.image.alt}
                  imageWidth={item.image.width}
                  imageHeight={item.image.height}
                  spanClass={
                    CUETONE_BENTO_PATTERN[idx % CUETONE_BENTO_PATTERN.length] ??
                    "lg:col-span-4 lg:row-span-2"
                  }
                  priority={idx < 3}
                  onSelect={() => setLightboxIndex(idx)}
                />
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

      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={activeFilm?.clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />

      <Lightbox
        images={allPhotoAssets}
        activeIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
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
