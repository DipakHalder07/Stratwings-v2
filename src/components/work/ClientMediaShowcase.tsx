"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Bookmark, Eye, Heart } from "lucide-react";
import type { ClientCaseStudy } from "@/types/client";
import { Badge } from "@/components/ui/badge";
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
          <span className="type-eyebrow text-ink-secondary">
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
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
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
              eyebrow="Best Performing Posts"
              title="Feed carousels & statics engineered for saves."
              description="Each post links directly out to the original Instagram asset (sample engagement figures shown)."
              className="mb-10"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {client.bestPosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge
                      variant="dark"
                      size="sm"
                      className="absolute top-3 left-3 bg-dark/80 capitalize backdrop-blur-sm"
                    >
                      {post.format}
                    </Badge>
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
                      className="mt-4 inline-flex items-center justify-between border-t border-line pt-3.5 text-xs font-semibold text-ink transition-colors hover:text-accent-ink"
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
        <section className="bg-[#0E0E11] py-16 text-on-dark md:py-22">
          <div className="container-editorial">
            <SectionHeading
              eyebrow="Vertical Reels"
              title="9:16 Reels built for watch-time & shares."
              description="Tap play to watch or jump straight to the live Instagram post."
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
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-dark-elevated text-on-dark hover:border-accent hover:text-accent cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        reelsRailRef.current?.scrollBy({ left: 320, behavior: "smooth" })
                      }
                      aria-label="Scroll reels right"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-dark-elevated text-on-dark hover:border-accent hover:text-accent cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : undefined
              }
              className="mb-10"
            />

            <div
              ref={reelsRailRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {client.reels.map((reel) => (
                <div key={reel.id} className="w-[275px] shrink-0 snap-start sm:w-[295px]">
                  <PhoneMockup
                    video={reel}
                    clientLabel={client.name}
                    viewsLabel={reel.viewsLabel}
                    instagramUrl={reel.instagramUrl}
                  />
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
              eyebrow="Brand Film & Documentary"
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
              eyebrow="Stories & Highlights"
              title="Daily touchpoints that convert warm followers."
              description="Interactive polls, countdown stickers, booking taps, and evergreen highlight covers."
              className="mb-10"
            />

            <div className="flex flex-wrap justify-center gap-6 sm:justify-start">
              {client.stories.map((story) => (
                <div key={story.id} className="w-[250px] sm:w-[270px]">
                  <PhoneMockup
                    image={story.media}
                    clientLabel={story.kind === "highlight" ? "Highlight" : "Story"}
                    caption={story.label}
                    instagramUrl={story.instagramUrl}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
