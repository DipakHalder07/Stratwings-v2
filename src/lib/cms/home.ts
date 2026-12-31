import { HERO_STATS_SUMMARY } from "@data/stats";
import {
  AGENCY_SHOWREEL,
  CLIENT_LOGOS,
  PARTNER_SPOTLIGHTS,
} from "@data/home";

export async function getHomePageData() {
  return {
    heroStatsSummary: HERO_STATS_SUMMARY,
    showreel: AGENCY_SHOWREEL,
    clientLogos: CLIENT_LOGOS,
    partnerSpotlights: PARTNER_SPOTLIGHTS,
  };
}
