import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { QuotePageView } from "@/components/pages/QuotePageView";

export const metadata: Metadata = {
  title: "Request a Free Quote — Blow-In Insulation | DEIKE & SOHN",
  description:
    "Request your free, non-binding quote for blow-in insulation or roof-tile joint restoration including a personal on-site inspection.",
  alternates: buildAlternates("quote", "en"),
};

export default async function EnglishQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <QuotePageView locale="en" initialService={service} />;
}
