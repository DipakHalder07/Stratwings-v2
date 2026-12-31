import type { NextConfig } from "next";

/** Pages of the previous static site that search engines still list. */
const OLD_SITE_PAGES: Record<string, string> = {
  index: "/",
  about: "/about",
  team: "/team",
  services: "/services",
  contact: "/contact",
  portfolio: "/work",
  projects: "/work",
  "case-study": "/work?type=casestudy",
  blog: "/journal",
  "blog-details": "/journal",
  website_development: "/services/website-design-development",
  social_media_marketing: "/services/social-media-marketing",
  search_engine_optimisation: "/services/seo",
  advertisement: "/services/paid-ads-ppc",
  automation: "/services/email-marketing-automation",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["mysql2"],
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      {
        source: "/dashboard/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      ...Object.entries(OLD_SITE_PAGES).map(([page, destination]) => ({
        source: `/${page}.html`,
        destination,
        permanent: true,
      })),
      { source: "/month-in-a-nutshell", destination: "/wings-of-the-month", permanent: true },
      {
        source: "/month-in-a-nutshell/:slug",
        destination: "/wings-of-the-month/:slug",
        permanent: true,
      },
      { source: "/pricing", destination: "/contact", permanent: true },
      // November edition is taken down; temporary so it can come back
      {
        source: "/wings-of-the-month/november-edition",
        destination: "/wings-of-the-month",
        permanent: false,
      },
      // Case studies that were taken down
      {
        source: "/work/:slug(anuraaga|kolkata-odyssey|banyan-bistro)",
        destination: "/work",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
