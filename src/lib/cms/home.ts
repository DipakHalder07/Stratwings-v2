import { AGENCY_STATS, HERO_STATS_SUMMARY } from "@data/stats";
import { INDUSTRIES } from "@data/industries";
import {
  AGENCY_SHOWREEL,
  CLIENT_LOGOS,
  PARTNER_SPOTLIGHTS,
  TESTIMONIALS,
} from "@data/home";
import { getLatestJournalSummaries } from "@/lib/cms/journal";

export async function getHomePageData() {
  const journalPreview = await getLatestJournalSummaries(3);

  return {
    stats: AGENCY_STATS,
    heroStatsSummary: HERO_STATS_SUMMARY,
    showreel: AGENCY_SHOWREEL,
    industries: INDUSTRIES,
    clientLogos: CLIENT_LOGOS,
    testimonials: TESTIMONIALS,
    journalPreview,
    partnerSpotlights: PARTNER_SPOTLIGHTS,
  };
}
