import { redirect } from "next/navigation";
import { getLatestMonthlyUpdate } from "@/lib/cms/monthly";

export default async function MonthInANutshellRedirectPage() {
  const latest = await getLatestMonthlyUpdate();
  redirect(`/journal/${latest.journalSlug}`);
}

