import type { MetadataRoute } from "next";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";

const BASE_URL = "https://technodorbit.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/solutions`, lastModified: new Date(), priority: 0.85 },
    { url: `${BASE_URL}/industries`, lastModified: new Date(), priority: 0.85 },
    { url: `${BASE_URL}/projects`, lastModified: new Date(), priority: 0.85 },
    { url: `${BASE_URL}/insights`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_DETAIL_PAGES.map(
    (service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      lastModified: new Date(),
      priority: 0.85,
    })
  );

  return [...staticRoutes, ...serviceRoutes];
}
