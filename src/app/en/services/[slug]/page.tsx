import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/services";
import { buildAlternates } from "@/lib/i18n/routes";
import { ServiceDetailView } from "@/components/pages/ServiceDetailView";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slugEn }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slugEn === slug);
  if (!service) return {};
  return {
    title: service.seoTitle.en,
    description: service.seoDescription.en,
    alternates: buildAlternates(service.routeKey, "en"),
  };
}

export default async function EnglishServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slugEn === slug);
  if (!service) notFound();
  return <ServiceDetailView service={service} locale="en" />;
}
