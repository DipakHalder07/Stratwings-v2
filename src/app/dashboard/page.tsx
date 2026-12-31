import type { Metadata } from "next";
import { AgencyDashboardClient } from "@/components/dashboard/AgencyDashboardClient";

export const metadata: Metadata = {
  title: "Agency Dashboard",
  description:
    "Internal Stratwings agency workspace for managing discovery calls, leads, careers, website feedback, and Cal.com widget settings.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AgencyDashboardPage() {
  return <AgencyDashboardClient />;
}

