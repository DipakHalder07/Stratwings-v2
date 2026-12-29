"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ALL_WORK, type MixedWorkItem } from "@/components/work/all-work";
import { isHotelVideo } from "@data/hotel-media";
import { Lightbox } from "@/components/shared/Lightbox";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import {
  CuetoneFeedCard,
  type CuetoneCardSourceRect,
} from "@/components/work/CuetoneFeedCard";
import { WEBSITE_CARD_RATIO, WebsiteFeedCard } from "@/components/work/WebsiteFeedCard";
import { JustifiedFeed } from "@/components/work/JustifiedFeed";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import { DailyCreativityView } from "@/components/work/DailyCreativityView";
import { CaseStudyBanner } from "@/components/work/CaseStudyBanner";
import { formatHeadline } from "@/lib/utils";
import { WorkSubNav } from "@/components/work/WorkSubNav";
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

/** Width divided by height of the image a card shows at rest. */
function mediaRatio(item: MixedWorkItem): number {
  if (item.kind === "website") return WEBSITE_CARD_RATIO;
  const image = item.kind === "video" ? item.video.poster : item.image;
  return image.width / image.height;
}

const isHotelItem = (item: MixedWorkItem) => item.kind === "video" && isHotelVideo(item.video);

export function PortfolioExplorer({
  clients,
  industries,
  services,
}: PortfolioExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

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

  const allPhotoAssets = React.useMemo<MediaAsset[]>(() => {
    return ALL_WORK
      .filter((item): item is Extract<MixedWorkItem, { kind: "photo" }> => item.kind === "photo")
      .map((item) => item.image);
  }, []);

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
    all: "Digital Marketing, Films & Campaigns",
    "daily-creativity": "Our Work Is Bringing Ideas To Life",
    casestudy: "Explore Our Latest Work",
  };

  return (
    <GsapPageReveal className="bg-white text-black">
      {/* Minimal Editorial Title */}
      <section className="container-editorial relative z-[1] flex flex-col items-start bg-white pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="overflow-hidden">
          <h1
            className="text-[20px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            {headingByTab[activeTab]}
          </h1>
        </div>
      </section>

      <WorkSubNav active={activeTab} allCount={ALL_WORK.length}>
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
      </WorkSubNav>

      {/* Active Work View */}
      <section
        aria-label={headingByTab[activeTab]}
        className="container-editorial relative z-[1] bg-white pb-16 md:pb-24"
      >
        {activeTab === "all" ? (
          <JustifiedFeed
            items={ALL_WORK}
            ratioOf={mediaRatio}
            isClosing={isHotelItem}
            renderItem={(item, idx) =>
              item.kind === "website" ? (
                <WebsiteFeedCard key={item.id} item={item.site} priority={idx < 4} />
              ) : (
                <CuetoneFeedCard
                  key={item.id}
                  title={item.title}
                  tag={item.tag}
                  kind={item.kind}
                  ctaLabel={item.ctaLabel}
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
              )
            }
          />
        ) : activeTab === "daily-creativity" ? (
          <DailyCreativityView />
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
                  className="block text-black"
                >
                  <CaseStudyBanner
                    client={client}
                    priority={idx < 3}
                  />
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
