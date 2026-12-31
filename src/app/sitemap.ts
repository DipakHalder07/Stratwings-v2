import type { MetadataRoute } from "next";
import { getAllNutshellEditions } from "@data/nutshell";
import { getAllClients } from "@/lib/cms/clients";
import { getAllServices } from "@/lib/cms/services";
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
  "/wings-of-the-month",
  "/careers",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [clients, services] = await Promise.all([
    getAllClients(),
    getAllServices(),
  ]);

  const lastMod = "2026-12-28";

  const toAbsolute = (src: string) => (src.startsWith("http") ? src : `${siteUrl}${src}`);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: lastMod,
    changeFrequency: route === "" ? "weekly" : "monthly",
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
    ...nutshellEntries,
  ];
}

