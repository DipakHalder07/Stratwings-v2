import { getStorageMode } from "@/lib/agency/store";
import type { EmailDelivery } from "@/lib/email/resend";

/**
 * Whether the team will actually see a submission: it was emailed or saved in MySQL. The local file
 * does not count in production, because every deploy replaces it.
 */
export function reachedTheTeam(delivery: EmailDelivery): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  return delivery.delivered || getStorageMode() === "mysql";
}
