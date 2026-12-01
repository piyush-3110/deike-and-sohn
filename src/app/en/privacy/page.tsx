import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { PrivacyPageView } from "@/components/pages/LegalPageView";

export const metadata: Metadata = {
  title: "Privacy Policy | Dachsanierung Deike & Sohn GmbH",
  description: "GDPR privacy policy of Dachsanierung Deike & Sohn GmbH.",
  alternates: buildAlternates("privacy", "en"),
};

export default function EnglishPrivacyPage() {
  return <PrivacyPageView locale="en" />;
}
