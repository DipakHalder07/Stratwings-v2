import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["mysql2"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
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
