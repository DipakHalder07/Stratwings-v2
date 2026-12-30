import type { WebsitePortfolioItem } from "@data/portfolios";
import { MAX_CARD_HEIGHT_PX } from "@/components/work/PortfolioFeedCard";
import { WebsiteScrollPreview } from "@/components/work/WebsiteScrollPreview";

/** Matches the `aspect-[16/10]` frame inside `WebsiteScrollPreview`. */
export const WEBSITE_CARD_RATIO = 16 / 10;

interface WebsiteFeedCardProps {
  item: WebsitePortfolioItem;
  priority: boolean;
}

/** Text-free website card for the mixed work feed: scrolls the full homepage on hover, opens the live site. */
export function WebsiteFeedCard({ item, priority }: WebsiteFeedCardProps) {
  return (
    <li
      className="relative min-w-0 list-none overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.5rem)] bg-[#e6e5e5]"
      // Same sizing rule as PortfolioFeedCard, so a row keeps one shared height
      style={{
        aspectRatio: WEBSITE_CARD_RATIO,
        flex: `${WEBSITE_CARD_RATIO * 100} 1 calc(var(--feed-row) * ${WEBSITE_CARD_RATIO})`,
        maxWidth: `min(100%, ${WEBSITE_CARD_RATIO * MAX_CARD_HEIGHT_PX}px)`,
      }}
    >
      <a
        href={item.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit the ${item.brand} website (opens in a new tab)`}
        className="group/site block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black"
      >
        <WebsiteScrollPreview item={item} priority={priority} />
      </a>
    </li>
  );
}
