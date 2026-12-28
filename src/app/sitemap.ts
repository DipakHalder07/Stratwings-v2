import type { MetadataRoute } from "next";
import { getAllNutshellEditions } from "@data/nutshell";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
import { getAllJournalPosts } from "@/lib/cms/journal";
import { getSiteUrl } from "@/lib/utils";

const STATIC_ROUTES = [
  "",
  "/work",
  "/work/websites",
  "/work/videos",
  "/work/brand-posts",
  "/services",
  "/about",
  "/culture",
  "/team",
  "/journal",
  "/wings-of-the-month",
  "/pricing",
  "/audit",
  "/careers",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [clients, services, posts] = await Promise.all([
    getAllClients(),
    getAllServices(),
    getAllJournalPosts(),
  ]);

  const lastMod = "2026-12-28";

  const toAbsolute = (src: string) => (src.startsWith("http") ? src : `${siteUrl}${src}`);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: lastMod,
    changeFrequency: route === "" || route === "/journal" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/work" || route === "/services" ? 0.9 : 0.7,
  }));

  const clientEntries: MetadataRoute.Sitemap = clients.map((client) => ({
    url: `${siteUrl}/work/${client.slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: 0.85,
    images: [toAbsolute(client.coverImage.src)],
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const journalEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/journal/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.75,
    images: [toAbsolute(post.coverImage.src)],
  }));

  const nutshellEntries: MetadataRoute.Sitemap = getAllNutshellEditions().map(
    (edition) => ({
      url: `${siteUrl}/wings-of-the-month/${edition.slug}`,
      lastModified: edition.publishedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    ...staticEntries,
    ...clientEntries,
    ...serviceEntries,
    ...journalEntries,
    ...nutshellEntries,
  ];
}

