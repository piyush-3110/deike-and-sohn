import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { PrivacyPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Dachsanierung Deike & Sohn GmbH",
  description: "Informationen zum Datenschutz gemäß DSGVO der Dachsanierung Deike & Sohn GmbH.",
  alternates: buildAlternates("privacy", "de"),
};

export default function GermanPrivacyPage() {
  return <PrivacyPageView locale="de" />;
}
