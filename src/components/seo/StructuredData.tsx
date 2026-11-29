import React from "react";
import { BUSINESS, SERVICES } from "@/lib/business";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS.name,
    url: BUSINESS.websiteUrl,
    telephone: "+4942187189503",
    email: BUSINESS.email,
    founder: {
      "@type": "Person",
      name: BUSINESS.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      postalCode: BUSINESS.postalCode,
      addressCountry: "DE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: "Bremen",
    },
    vatID: BUSINESS.vatId,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Bodenbeläge, Parkett, Estrich & Sonnenschutz",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name.de,
          description: s.shortDescription.de,
          url: `${BUSINESS.websiteUrl}/leistungen/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
