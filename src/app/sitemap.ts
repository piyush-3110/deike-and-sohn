import type { MetadataRoute } from "next";
import { BUSINESS, SERVICES } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS.websiteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/leistungen",
    "/galerie",
    "/ueber-uns",
    "/kontakt",
    "/angebot",
    "/impressum",
    "/datenschutz",
    "/agb",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: (path === "" || path === "/leistungen" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: path === "" ? 1.0 : path === "/leistungen" || path === "/angebot" ? 0.9 : 0.7,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${base}/leistungen/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
