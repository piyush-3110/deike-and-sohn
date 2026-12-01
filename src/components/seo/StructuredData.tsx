import React from "react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";

export function LocalBusinessJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${BUSINESS.websiteUrl}/#organization`,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.brandName,
    url: `${BUSINESS.websiteUrl}${routePath("home", locale)}`,
    telephone: "+4951325866066",
    faxNumber: "+4951325866068",
    email: BUSINESS.contact.email,
    image: `${BUSINESS.websiteUrl}/images/deike/hero-clinker-house.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: `${BUSINESS.address.city} ${BUSINESS.address.district}`,
      postalCode: BUSINESS.address.postalCode,
      addressRegion: BUSINESS.address.region,
      addressCountry: "DE",
    },
    areaServed: BUSINESS.serviceHubs.map((hub) => ({
      "@type": "City",
      name: hub,
    })),
    founder: {
      "@type": "Person",
      name: BUSINESS.managingDirector,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "de" ? "Einblasdämmung & Dachsanierung" : "Blow-In Insulation & Roof Restoration",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pick(s.title, locale),
          description: pick(s.summary, locale),
          url: `${BUSINESS.websiteUrl}${routePath(s.routeKey, locale)}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  urlPath,
}: {
  name: string;
  description: string;
  urlPath: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BUSINESS.websiteUrl}${urlPath}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: BUSINESS.legalName,
      telephone: "+4951325866066",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        addressLocality: `${BUSINESS.address.city} ${BUSINESS.address.district}`,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: "DE",
      },
    },
    areaServed: "Region Hannover & Niedersachsen (~100 km Umkreis)",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqPageJsonLd({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
