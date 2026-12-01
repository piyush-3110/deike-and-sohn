import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { QuotePageView } from "@/components/pages/QuotePageView";

export const metadata: Metadata = {
  title: "Kostenloses Angebot anfordern — Einblasdämmung | DEIKE & SOHN",
  description:
    "Fordern Sie Ihr kostenloses und unverbindliches Angebot für Einblasdämmung oder Dachpfannen-Verstrichsanierung inklusive Vor-Ort-Termin an.",
  alternates: buildAlternates("quote", "de"),
};

export default async function GermanQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <QuotePageView locale="de" initialService={service} />;
}
