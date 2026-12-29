import {
  COMMERCIAL_VIDEOS,
  VERTICAL_REELS_PORTFOLIO,
} from "@data/portfolios";
import { HOTEL_VIDEOS } from "@data/hotel-media";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GsapPageReveal } from "@/components/motion/GsapPageReveal";
import { ALL_WORK } from "@/components/work/all-work";
import { WorkSubNav } from "@/components/work/WorkSubNav";
import { VideoPortfolioView } from "@/components/work/VideoPortfolioView";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildVideoObjectJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "Video & Reels Production Portfolio",
  description:
    "Watch Stratwings's commercial hospitality films, 3D CGI launches, and high-retention 9:16 vertical Reels built for organic reach and bookings.",
  path: "/work/videos",
});

export default function VideosPortfolioPage() {
  return (
    <GsapPageReveal className="bg-white text-black">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: "Video & Reels Production", path: "/work/videos" },
        ])}
      />
      <JsonLd
        data={buildWebPageJsonLd({
          type: "CollectionPage",
          name: "Video & Reels Production Portfolio",
          description:
            "Commercial property films, 3D CGI launches, and high-retention 9:16 vertical Reels shot and graded by Stratwings.",
          path: "/work/videos",
        })}
      />
      {COMMERCIAL_VIDEOS.map((item) => (
        <JsonLd
          key={item.id}
          data={buildVideoObjectJsonLd({
            video: item.video,
            description: `${item.client} — ${item.summary}`,
            pagePath: "/work/videos",
          })}
        />
      ))}
      <section className="container-editorial relative z-[1] flex flex-col items-start bg-white pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="overflow-hidden">
          <h1
            className="text-[20px] font-bold capitalize leading-[1.2] text-black sm:text-[37px] sm:leading-[1.4] md:text-[36px] lg:text-[48px] xl:leading-[1.3]"
          >
            Films &amp; Short-Form Motion Engineered To Hold Attention
          </h1>
        </div>
      </section>

      <WorkSubNav active="videos" allCount={ALL_WORK.length} />

      <VideoPortfolioView
        commercialFilms={COMMERCIAL_VIDEOS}
        reels={[...VERTICAL_REELS_PORTFOLIO, ...HOTEL_VIDEOS]}
      />
    </GsapPageReveal>
  );
}

