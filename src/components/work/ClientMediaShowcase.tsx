"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Bookmark, Eye, Heart } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import { InstagramLogoIcon } from "@/components/ui/SocialIcons";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

type ContentFilter = "all" | "posts" | "reels" | "videos" | "stories";

interface ClientMediaShowcaseProps {
  client: ClientCaseStudy;
}

export function ClientMediaShowcase({ client }: ClientMediaShowcaseProps) {
  const [filter, setFilter] = React.useState<ContentFilter>("all");
  const reelsRailRef = React.useRef<HTMLDivElement>(null);

  const allTabs: Array<{ value: ContentFilter; label: string; count: number }> = [
    {
      value: "all",
      label: "All",
      count:
        client.bestPosts.length +
        client.reels.length +
        (client.documentaryVideo ? 1 : 0) +
        client.stories.length,
    },
    { value: "posts", label: "Posts", count: client.bestPosts.length },
    { value: "reels", label: "Reels", count: client.reels.length },
    {
      value: "videos",
      label: "Videos",
      count: client.documentaryVideo ? 1 : 0,
    },
    { value: "stories", label: "Stories", count: client.stories.length },
  ];
  const tabs = allTabs.filter((t) => t.value === "all" || t.count > 0);

  const showPosts = (filter === "all" || filter === "posts") && client.bestPosts.length > 0;
  const showReels = (filter === "all" || filter === "reels") && client.reels.length > 0;
  const showVideos =
    (filter === "all" || filter === "videos") && Boolean(client.documentaryVideo);
  const showStories =
    (filter === "all" || filter === "stories") && client.stories.length > 0;

  return (
    <div id="creative-work">
      {/* Sticky-friendly Content-Type Filter Bar */}
      <section className="border-b border-line bg-surface py-6">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-semibold text-ink-secondary">
            Filter Client Deliverables
          </span>

          <div role="tablist" aria-label="Filter client showcase content" className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium cursor-pointer",
                    active
                      ? "bg-ink text-on-dark"
                      : "border border-line bg-canvas text-ink-secondary hover:border-ink hover:text-ink"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      active ? "text-on-dark/75" : "text-ink-muted"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1. Best Posts Grid */}
      {showPosts ? (
        <section className="border-b border-line bg-canvas py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              title="Feed carousels & statics engineered for saves."
              description="Each post links directly out to the original Instagram asset."
              className="mb-10"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {client.bestPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {post.title}
                      </h3>

                      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-canvas p-3 text-center">
                        <div>
                          <p className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            <Eye className="h-3 w-3 text-accent-ink" aria-hidden="true" />
                            Reach
                          </p>
                          <p className="mt-0.5 font-display text-xs font-bold text-ink">
                            {post.reach}
                          </p>
                        </div>
                        <div className="border-x border-line">
                          <p className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            <Heart className="h-3 w-3 text-accent-ink" aria-hidden="true" />
                            Likes
                          </p>
                          <p className="mt-0.5 font-display text-xs font-bold text-ink">
                            {post.likes}
                          </p>
                        </div>
                        <div>
                          <p className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            <Bookmark className="h-3 w-3 text-accent-ink" aria-hidden="true" />
                            Saves
                          </p>
                          <p className="mt-0.5 font-display text-xs font-bold text-ink">
                            {post.saves}
                          </p>
                        </div>
                      </div>
                    </div>

                    <a
                      href={post.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-between border-t border-line pt-3.5 text-xs font-semibold text-ink hover:text-accent-ink"
                    >
                      <span>View original Instagram post</span>
                      <InstagramLogoIcon className="h-4 w-4 text-accent-ink" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 2. Reels Slider (9:16 Phone Mockups on Dark Stage) */}
      {showReels ? (
        <section className="relative overflow-hidden bg-[#0E0E11] py-16 text-on-dark md:py-22">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 h-[480px] bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(255,77,28,0.08),transparent_72%)]"
          />

          <div className="container-editorial relative z-10">
            <SectionHeading
              title="9:16 Reels built for watch-time & shares."
              description="Tap any iPhone to watch in full screen with sound."
              tone="dark"
              action={
                client.reels.length > 1 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        reelsRailRef.current?.scrollBy({ left: -320, behavior: "smooth" })
                      }
                      aria-label="Scroll reels left"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.12] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        reelsRailRef.current?.scrollBy({ left: 320, behavior: "smooth" })
                      }
                      aria-label="Scroll reels right"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.12] cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : undefined
              }
              className="mb-10"
            />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-4 bg-gradient-to-r from-[#0E0E11] via-[#0E0E11]/75 to-transparent backdrop-blur-[12px] [mask-image:linear-gradient(to_right,black_30%,transparent_100%)] sm:block sm:w-8 lg:w-[max(4.35rem,calc((100vw-1440px)/2+4.35rem))]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-[#0E0E11] via-[#0E0E11]/75 to-transparent backdrop-blur-[12px] [mask-image:linear-gradient(to_left,black_40%,transparent_100%)] sm:block sm:w-32 lg:w-[max(12rem,calc((100vw-1440px)/2+11rem))]"
            />
            <div
              ref={reelsRailRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 py-2 pb-4 [scrollbar-width:none] sm:px-9 lg:px-[max(4.5rem,calc((100vw-1440px)/2+4.5rem))] [&::-webkit-scrollbar]:hidden"
            >
              {client.reels.map((reel) => (
                <div key={reel.id} className="w-[248px] shrink-0 snap-start sm:w-[272px]">
                  <PhoneMockup video={reel} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. Story-Based / Documentary Video (16:9 Widescreen Player) */}
      {showVideos && client.documentaryVideo ? (
        <section className="border-b border-line bg-surface py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              title={client.documentaryVideo.title}
              description="Long-form visual storytelling designed to build authority across YouTube, Meta campaigns, and website hero placements."
              className="mb-8"
            />

            <VideoPlayer video={client.documentaryVideo} aspectRatio="16/9" />
          </div>
        </section>
      ) : null}

      {/* 4. Stories & Highlights in Phone Mockups */}
      {showStories ? (
        <section className="border-b border-line bg-canvas py-16 md:py-22">
          <div className="container-editorial">
            <SectionHeading
              title="Daily touchpoints that convert warm followers."
              description="Interactive polls, countdown stickers, booking taps, and evergreen highlight covers."
              className="mb-10"
            />

            <div className="flex flex-wrap justify-center gap-6 sm:justify-start">
              {client.stories.map((story) => (
                <div key={story.id} className="w-[244px] sm:w-[264px]">
                  <PhoneMockup image={story.media} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
