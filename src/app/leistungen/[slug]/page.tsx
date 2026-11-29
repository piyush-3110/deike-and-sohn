import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS, getServiceBySlug, SERVICES } from "@/lib/business";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle.de,
    description: service.seoDescription.de,
    alternates: {
      canonical: `/leistungen/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle.de,
      description: service.seoDescription.de,
      images: [{ url: service.image, alt: service.imageAlt.de }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name.de,
    description: service.overview.de,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: BUSINESS.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.street,
        addressLocality: BUSINESS.city,
        postalCode: BUSINESS.postalCode,
        addressCountry: "DE",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Bremen",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailClient service={service} />
    </>
  );
}
