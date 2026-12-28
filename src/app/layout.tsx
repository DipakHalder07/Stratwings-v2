import type { Metadata } from "next";
import { Montserrat, Playfair_Display, Sora } from "next/font/google";
import { SITE_CONFIG } from "@data/site";
import { getAllServices } from "@/lib/cms/services";
import { getFeaturedClients } from "@/lib/cms/clients";
import { getLatestMonthlyUpdate } from "@/lib/cms/monthly";
import { getSiteUrl } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { getAnnouncementScript } from "@/lib/announcement";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { DiscoveryCallWidget } from "@/components/shared/DiscoveryCallWidget";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/jsonld";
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

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-editorial-serif",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.descriptor}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Digital Marketing Agency",
  keywords: [
    "digital marketing agency in Siliguri",
    "digital marketing company North Bengal",
    "social media marketing Siliguri",
    "SEO services Siliguri",
    "Google and Meta Ads agency",
    "website design Siliguri",
    "branding agency Siliguri",
    "Reels and brand film production",
    "Stratwings",
  ],
  alternates: {
    types: {
      "text/markdown": [
        { url: `${siteUrl}/llms.txt`, title: "Stratwings LLM Summary (llms.txt)" },
        { url: `${siteUrl}/llms-full.txt`, title: "Stratwings Full AI Context (llms-full.txt)" },
      ],
    },
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.descriptor}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.descriptor}`,
    description: SITE_CONFIG.description,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [services, featuredClients, latestMonthly] = await Promise.all([
    getAllServices(),
    getFeaturedClients(),
    getLatestMonthlyUpdate(),
  ]);

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${sora.variable} ${montserrat.variable} ${playfair.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink">
        <script
          dangerouslySetInnerHTML={{ __html: getAnnouncementScript(latestMonthly.displayMonth) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <SiteChrome
            announcement={
              <AnnouncementBar
                monthLabel={latestMonthly.displayMonth}
                href="/wings-of-the-month/november-edition"
              />
            }
            header={
              <SiteHeader
                services={services}
                featuredClients={featuredClients}
              />
            }
            footer={<SiteFooter />}
            floatingWidget={<DiscoveryCallWidget />}
          >
            {children}
          </SiteChrome>
          <CustomCursor />
        </SmoothScrollProvider>
        <JsonLd data={buildWebSiteJsonLd()} />
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildLocalBusinessJsonLd()} />
      </body>
    </html>
  );
}
