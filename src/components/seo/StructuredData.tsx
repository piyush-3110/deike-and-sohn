import React from "react";
import { BUSINESS, SERVICES } from "@/lib/business";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: BUSINESS.name,
    url: BUSINESS.websiteUrl,
    telephone: "+491725140162",
    foundingDate: "1993",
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
    sameAs: [BUSINESS.googleProfileUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.googleRatingNumeric,
      reviewCount: BUSINESS.googleReviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dachdeckerei, Dachreparatur, Flachdach, Dämmung & Trockenbau",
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
