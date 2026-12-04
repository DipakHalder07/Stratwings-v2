import nov2026 from "@data/monthly/2026-11.json";
import oct2026 from "@data/monthly/2026-10.json";
import sep2026 from "@data/monthly/2026-09.json";
import type { MonthlyUpdate } from "@/types/monthly";

const MONTHLY_ARCHIVE: MonthlyUpdate[] = [
  nov2026 as MonthlyUpdate,
  oct2026 as MonthlyUpdate,
  sep2026 as MonthlyUpdate,
];

/**
 * CMS-agnostic Monthly Spotlight repository.
 * Reads from /data/monthly/YYYY-MM.json ordered newest-first.
 */
export async function getLatestMonthlyUpdate(): Promise<MonthlyUpdate> {
  return MONTHLY_ARCHIVE[0];
}

export async function getAllMonthlyUpdates(): Promise<MonthlyUpdate[]> {
  return MONTHLY_ARCHIVE;
}
