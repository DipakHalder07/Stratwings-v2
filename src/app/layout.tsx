import type { Metadata } from "next";
import { Montserrat, Sora } from "next/font/google";
import { SITE_CONFIG } from "@data/site";
import { getAllServices } from "@/lib/cms/services";
import { getFeaturedClients } from "@/lib/cms/clients";
import {
  getAllMonthlyUpdates,
  getLatestMonthlyUpdate,
} from "@/lib/cms/monthly";
import { getSiteUrl } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { AnalyticsScripts } from "@/components/shared/AnalyticsScripts";
import { JsonLd } from "@/components/shared/JsonLd";
import { buildLocalBusinessJsonLd, buildOrganizationJsonLd } from "@/lib/seo/jsonld";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  preload: true,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_CONFIG.name} — Results-Oriented Digital Marketing Agency`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Results-Oriented Digital Marketing Agency`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Results-Oriented Digital Marketing Agency`,
    description: SITE_CONFIG.description,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [services, featuredClients, latestMonthly, monthlyUpdates] =
    await Promise.all([
      getAllServices(),
      getFeaturedClients(),
      getLatestMonthlyUpdate(),
      getAllMonthlyUpdates(),
    ]);

  return (
    <html
      lang="en"
      className={`${sora.variable} ${montserrat.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <AnnouncementBar
            monthLabel={latestMonthly.displayMonth}
            href={`/journal/${latestMonthly.journalSlug}`}
          />
          <SiteHeader
            services={services}
            featuredClients={featuredClients}
            latestMonthly={latestMonthly}
            monthlyUpdates={monthlyUpdates}
          />
          <main
            id="main-content"
            className="relative z-[1] -mb-8 flex-1 overflow-clip rounded-b-[2rem] bg-white pb-8 md:-mb-12 md:rounded-b-[3rem] md:pb-12"
          >
            {children}
          </main>
          <SiteFooter services={services} />
          <FloatingWhatsApp />
        </SmoothScrollProvider>
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
