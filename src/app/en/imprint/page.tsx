import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ImprintPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Imprint (Legal Notice) | Dachsanierung Deike & Sohn GmbH",
  description: "Statutory legal notice of Dachsanierung Deike & Sohn GmbH, Lehrte OT Ahlten.",
  alternates: buildAlternates("imprint", "en"),
};

export default function EnglishImprintPage() {
  return <ImprintPageView locale="en" />;
}
