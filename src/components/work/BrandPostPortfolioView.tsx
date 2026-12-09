"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type {
  BrandPostFilter,
  BrandPostPortfolioItem,
  InstagramCampaignCategory,
  InstagramCampaignItem,
} from "@data/portfolios";
import type { ClientLogoItem } from "@/types/home";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Lightbox } from "@/components/shared/Lightbox";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

interface BrandPostPortfolioViewProps {
  logos: ClientLogoItem[];
  posts: BrandPostPortfolioItem[];
  instagramCampaigns?: InstagramCampaignItem[];
}

const POST_FILTERS: Array<"All" | BrandPostFilter> = [
  "All",
  "Social Posts",
  "Brand Identity",
  "Editorial Campaigns",
];

const CAMPAIGN_FILTERS: Array<"All" | InstagramCampaignCategory> = [
  "All",
  "CGI & VFX",
  "Retail & FMCG",
  "Hospitality & F&B",
  "Events & Sports",
  "Fashion & Tech",
];

const LOGO_TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "object-contain brightness-0 opacity-75",
  "gold-png": "object-contain brightness-0 opacity-75",
  "white-png": "object-contain brightness-0 opacity-80",
  "paper-jpg": "object-contain mix-blend-multiply grayscale contrast-150 opacity-85",
  "dark-badge": "object-contain grayscale opacity-85 rounded-md",
};

export function BrandPostPortfolioView({
  logos,
  posts,
  instagramCampaigns = [],
}: BrandPostPortfolioViewProps) {
  const [filter, setFilter] = React.useState<"All" | BrandPostFilter>("All");
  const [campaignFilter, setCampaignFilter] = React.useState<
    "All" | InstagramCampaignCategory
  >("All");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const filteredPosts = React.useMemo(() => {
    if (filter === "All") return posts;
    return posts.filter((p) => p.category === filter);
  }, [posts, filter]);

  const filteredCampaigns = React.useMemo(() => {
    if (campaignFilter === "All") return instagramCampaigns;
    return instagramCampaigns.filter((c) => c.category === campaignFilter);
  }, [instagramCampaigns, campaignFilter]);

  const lightboxImages = React.useMemo<MediaAsset[]>(
    () =>
      filteredPosts.map((p) => ({
        src: p.src,
        alt: p.alt,
        width: p.width,
        height: p.height,
        caption: `${p.client}: ${p.title}`,
      })),
    [filteredPosts]
  );

  return (
    <div className="bg-white text-black">
      {/* Part 1: Brand Identity Systems & Marks */}
      <section
        aria-label="Brand identities crafted by Stratwings"
        className="px-[5%] pt-4 pb-14 md:pb-18"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Visual Identities &amp; Brand Marks
          </h2>
          <p className="text-sm text-[#555555]">
            Logotypes, typography suites, and visual worlds built for category distinction.
          </p>
        </div>

        <ul className="grid grid-cols-2 border-t border-l border-black/15 sm:grid-cols-3 lg:grid-cols-5">
          {logos.map((logo) => {
            const inner = (
              <div className="flex h-full flex-col items-center justify-between gap-4 p-6 sm:p-7">
                <div className="relative h-14 w-full max-w-[140px]">
                  <Image
                    src={logo.logoSrc}
                    alt={logo.name}
                    fill
                    sizes="140px"
                    className={LOGO_TONE_CLASSES[logo.logoTone]}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-black">{logo.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-[#666666]">
                    {logo.subtitle}
                  </p>
                </div>
              </div>
            );

            return (
              <li
                key={logo.id}
                className="border-r border-b border-black/15 bg-white"
              >
                {logo.slug ? (
                  <Link href={`/work/${logo.slug}`} className="block h-full">
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Part 2: Filterable Social Posts & Campaign Design Grid with Lightbox */}
      <section
        aria-label="Social post and campaign feed portfolio"
        className="px-[5%] pb-20 md:pb-24"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Feed Creatives, Carousels &amp; Campaign Artwork
          </h2>

          <div className="flex flex-wrap items-center gap-2 shrink-0 lg:flex-nowrap">
            {POST_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(tab);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "rounded-[10px] border px-4 py-2 text-xs font-medium cursor-pointer sm:text-sm",
                    active
                      ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                      : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => (
            <li key={post.id} className="flex flex-col">
              <button
                type="button"
                data-cursor-text="View Now"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block aspect-square w-full overflow-hidden rounded-[10px] bg-[#e6e5e5] text-left cursor-pointer"
              >
                <SkeletonImage
                  src={post.src}
                  alt={post.alt}
                  fill
                  loading={idx < 3 ? "eager" : "lazy"}
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="rounded-[10px] object-cover"
                />
              </button>

              <div className="mt-3 flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold leading-[1.35] text-black">
                    {post.client}: {post.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#666666]">{post.formatLabel}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {post.instagramUrl ? (
                    <a
                      href={post.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#555555] underline underline-offset-4 hover:text-black"
                    >
                      Instagram
                    </a>
                  ) : null}
                  {post.caseStudyHref ? (
                    <Link
                      href={post.caseStudyHref}
                      className="text-xs font-medium text-black underline underline-offset-4"
                    >
                      Case Study
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Part 3: Tagged Client Campaigns Live on @stratwings Instagram */}
      {instagramCampaigns.length > 0 ? (
        <section
          aria-label="Live brand campaigns on Instagram"
          className="border-t border-black/10 px-[5%] py-16 md:py-20"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
                Tagged Client Campaigns on @stratwings
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-[1.6] text-[#555555]">
                Explore real retail launches, festive storytelling, events, and 3D CGI campaigns
                shipped across East India.
              </p>
            </div>
            <a
              href="https://www.instagram.com/stratwings/tagged/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-black hover:border-black"
            >
              <span>View @stratwings/tagged</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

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
                  className="flex h-full flex-col justify-between rounded-[12px] border border-black/12 bg-white p-5 hover:border-black"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-black">
                        {item.brand}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold text-accent-ink">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#222222]">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#666666]">
                      {item.handle} · {item.category}
                    </p>
                    <p className="mt-2 text-xs leading-[1.55] text-[#555555]">{item.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-3 text-xs font-medium text-black">
                    <span className="inline-flex items-center gap-1.5">
                      <InstagramLogoIcon className="h-3.5 w-3.5" />
                      <span>Open on Instagram</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Lightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}

