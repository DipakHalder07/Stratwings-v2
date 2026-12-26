import { SITE_CONFIG } from "@data/site";

export const CAL_NAMESPACE = "discovery";

export const CAL_EMBED_CONFIG = {
  layout: "month_view",
  theme: "light",
  useSlotsViewOnSmallScreen: "true",
} as const;

/** "https://cal.com/user/event?x=1" → "user/event" (the format Cal's embed expects). */
export function toCalLink(url: string): string {
  try {
    return new URL(url).pathname.replace(/^\/+|\/+$/g, "");
  } catch {
    return url.replace(/^\/+|\/+$/g, "");
  }
}

export const CAL_LINK = toCalLink(SITE_CONFIG.bookingUrl);

/** Spread onto any <button> to open the Cal.com booking popup on click. */
export const CAL_POPUP_ATTRS = {
  "data-cal-namespace": CAL_NAMESPACE,
  "data-cal-link": CAL_LINK,
  "data-cal-config": JSON.stringify(CAL_EMBED_CONFIG),
};
