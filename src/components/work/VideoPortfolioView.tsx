"use client";

import * as React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type {
  CommercialVideoItem,
  InstagramCampaignCategory,
  InstagramCampaignItem,
} from "@data/portfolios";
import { SITE_CONFIG } from "@data/site";
import type { VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface VideoPortfolioViewProps {
  commercialFilms: CommercialVideoItem[];
  reels: VideoAsset[];
  instagramCampaigns?: InstagramCampaignItem[];
}

type VideoTab = "all" | "films" | "reels" | "tagged";

const CAMPAIGN_FILTERS: Array<"All" | InstagramCampaignCategory> = [
  "All",
  "CGI & VFX",
  "Retail & FMCG",
  "Hospitality & F&B",
  "Events & Sports",
  "Fashion & Tech",
];

export function VideoPortfolioView({
  commercialFilms,
  reels,
  instagramCampaigns = [],
}: VideoPortfolioViewProps) {
  const reelsSectionRef = React.useRef<HTMLElement>(null);
  const [tab, setTab] = React.useState<VideoTab>("all");
  const [campaignFilter, setCampaignFilter] = React.useState<
    "All" | InstagramCampaignCategory
  >("All");

  const showFilms = tab === "all" || tab === "films";
  const showReels = tab === "all" || tab === "reels";
  const showTagged = tab === "all" || tab === "tagged";

  React.useEffect(() => {
    if (!showReels) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-portfolio-reel-phone]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: reelsSectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, reelsSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [showReels]);

  const filteredCampaigns = React.useMemo(() => {
    if (campaignFilter === "All") return instagramCampaigns;
    return instagramCampaigns.filter((c) => c.category === campaignFilter);
  }, [instagramCampaigns, campaignFilter]);

  return (
    <div className="bg-white text-black">
      {/* Format Switcher inside px-[5%] */}
      <div className="px-[5%] pt-4 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: "all" as const, label: "All Video Formats" },
            { key: "films" as const, label: "Brand Films (16:9)" },
            { key: "reels" as const, label: "Vertical Reels (9:16)" },
            { key: "tagged" as const, label: `Tagged Client Reels (${instagramCampaigns.length})` },
          ].map((option) => {
            const active = tab === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(option.key)}
                className={cn(
                  "rounded-[10px] border px-4 py-2 text-xs font-medium cursor-pointer sm:text-sm",
                  active
                    ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                    : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Band 1: Widescreen 16:9 Commercial Brand Films on White */}
      {showFilms ? (
        <section
          aria-label="Commercial Brand Films"
          className="bg-white px-[5%] pb-16 md:pb-20"
        >
          <h2 className="mb-8 text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Commercials &amp; Brand Films
          </h2>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {commercialFilms.map((item, idx) => (
              <li key={item.id} className="flex flex-col">
                <div className="overflow-hidden rounded-[12px] bg-black">
                  <VideoPlayer
                    video={item.video}
                    aspectRatio="16/9"
                    cleanPhoneFrame
                    showCaption={false}
                    priority={idx < 2}
                    className="rounded-[12px] border-0"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold leading-[1.3] text-black">
                      {item.title}
                    </h3>
                    {item.video.instagramUrl ? (
                      <a
                        href={item.video.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-black underline underline-offset-4 hover:text-accent-ink"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#666666]">
                    {item.client} · {item.category}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#444444]">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Band 2: Full-Width Cosmic Blue Stage with 4-Column Titanium iPhone Grid */}
      {showReels ? (
        <section
          ref={reelsSectionRef}
          aria-label="Vertical 9:16 Reels Showcase"
          className="relative overflow-hidden bg-[#050817] py-18 text-white md:py-24"
        >
          <CosmicBlueBackdrop />

          <div className="relative z-10 w-full px-5 sm:px-9 lg:px-[72px]">
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="type-display-2 font-bold text-white">
                  Vertical Reels Built For Organic Recall
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-white/75 sm:text-base">
                  Scripted, shot, and edited in-house across Siliguri, North Bengal, and Kolkata.
                  Tap any iPhone frame to watch with sound.
                </p>
              </div>

              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-white/50 pb-1 font-display text-sm font-medium text-white hover:border-white"
              >
                <span>Book a Reels Sprint</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
              {reels.map((reel) => (
                <div
                  key={reel.id}
                  data-portfolio-reel-phone
                  className="flex justify-center"
                >
                  <PhoneMockup video={reel} className="max-w-[264px]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Band 3: Verified Tagged Client Videos & Campaigns on @stratwings Instagram */}
      {showTagged && instagramCampaigns.length > 0 ? (
        <section
          aria-label="Featured Campaigns on Instagram"
          className="bg-white px-[5%] pt-16 pb-20 md:pt-24 md:pb-24"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
                Tagged Client Reels &amp; Campaigns on @stratwings
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-[1.6] text-[#555555]">
                3D CGI launches, festive ad films, concerts, and client-tagged reels live across
                partner Instagram handles.
              </p>
            </div>

            <a
              href="https://www.instagram.com/stratwings/tagged/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-black hover:border-black"
            >
              <span>View all tagged Reels</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Vertical category filter bar */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {CAMPAIGN_FILTERS.map((cat) => {
              const active = campaignFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCampaignFilter(cat)}
                  className={cn(
                    "rounded-[10px] border px-3.5 py-1.5 text-xs font-medium cursor-pointer sm:text-sm",
                    active
                      ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                      : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCampaigns.map((item) => (
              <li key={item.id}>
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col justify-between rounded-[12px] border border-black/12 bg-white p-6 hover:border-black"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold leading-snug text-black">
                        {item.brand}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold text-accent-ink">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#222222]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#666666]">
                      {item.handle} · {item.category}
                    </p>
                    <p className="mt-3 text-sm leading-[1.55] text-[#444444]">{item.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-3.5 text-xs font-medium text-black">
                    <span className="inline-flex items-center gap-1.5">
                      <InstagramLogoIcon className="h-3.5 w-3.5" />
                      <span>Watch on Instagram</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

