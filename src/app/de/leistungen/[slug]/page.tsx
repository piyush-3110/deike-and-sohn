import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/services";
import { buildAlternates } from "@/lib/i18n/routes";
import { ServiceDetailView } from "@/components/pages/ServiceDetailView";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slugDe }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slugDe === slug);
  if (!service) return {};
  return {
    title: service.seoTitle.de,
    description: service.seoDescription.de,
    alternates: buildAlternates(service.routeKey, "de"),
  };
}

export default async function GermanServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slugDe === slug);
  if (!service) notFound();
  return <ServiceDetailView service={service} locale="de" />;
}
