import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";
import { ROUTE_PATHS } from "@/lib/i18n/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS.websiteUrl;
  const now = new Date();

  return Object.entries(ROUTE_PATHS).flatMap(([key, pair]) => {
    const priority = key === "home" ? 1.0 : key.startsWith("service:") ? 0.9 : 0.75;
    const alternates = {
      languages: {
        "de-DE": `${base}${pair.de}`,
        en: `${base}${pair.en}`,
      },
    };
    return [
      {
        url: `${base}${pair.de}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority,
        alternates,
      },
      {
        url: `${base}${pair.en}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: Number((priority - 0.1).toFixed(2)),
        alternates,
      },
    ];
  });
}
