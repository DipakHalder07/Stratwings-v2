import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";

/** AI training and scraping crawlers explicitly disallowed from ingesting site content. */
const BLOCKED_AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "meta-externalagent",
  "FacebookBot",
  "Amazonbot",
  "cohere-ai",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "Diffbot",
  "Omgilibot",
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard"],
      },
      {
        userAgent: BLOCKED_AI_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
