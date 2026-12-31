"use client";

import { ALL_WORK } from "@/components/work/all-work";
import { JustifiedFeed } from "@/components/work/JustifiedFeed";
import { isHotelItem, mediaRatio } from "@/components/work/PortfolioExplorer";
import { MAX_CARD_HEIGHT_PX } from "@/components/work/PortfolioFeedCard";

/** Loading state of the "All" feed: the real row layout, so the page keeps its height when cards arrive. */
export function WorkFeedSkeleton() {
  return (
    <div aria-hidden="true">
      <JustifiedFeed
        items={ALL_WORK}
        ratioOf={mediaRatio}
        isClosing={isHotelItem}
        renderItem={(item) => {
          const ratio = mediaRatio(item);
          return (
            <li
              key={item.id}
              className="skeleton-bone min-w-0 list-none rounded-[clamp(0.75rem,1.2vw,1.5rem)]"
              // Same sizing rule as PortfolioFeedCard
              style={{
                aspectRatio: ratio,
                flex: `${ratio * 100} 1 calc(var(--feed-row) * ${ratio})`,
                maxWidth: `min(100%, ${Math.round(ratio * MAX_CARD_HEIGHT_PX)}px)`,
              }}
            />
          );
        }}
      />
    </div>
  );
}
