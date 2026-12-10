import { HERO_STATS_SUMMARY } from "@data/stats";
import {
  AGENCY_SHOWREEL,
  CLIENT_LOGOS,
  PARTNER_SPOTLIGHTS,
} from "@data/home";
import { getLatestJournalSummaries } from "@/lib/cms/journal";

export async function getHomePageData() {
  const journalPreview = await getLatestJournalSummaries(3);

  return {
    heroStatsSummary: HERO_STATS_SUMMARY,
    showreel: AGENCY_SHOWREEL,
    clientLogos: CLIENT_LOGOS,
    journalPreview,
    partnerSpotlights: PARTNER_SPOTLIGHTS,
  };
}
