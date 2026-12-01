import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ImprintPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Impressum | Dachsanierung Deike & Sohn GmbH",
  description: "Gesetzliche Anbieterkennzeichnung der Dachsanierung Deike & Sohn GmbH, Lehrte OT Ahlten.",
  alternates: buildAlternates("imprint", "de"),
};

export default function GermanImprintPage() {
  return <ImprintPageView locale="de" />;
}
