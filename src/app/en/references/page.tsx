import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ReferencesPageView } from "@/components/pages/ReferencesPageView";

export const metadata: Metadata = {
  title: "References & Verified Reviews Greater Hanover | DEIKE & SOHN",
  description:
    "Service coverage within approx. 100 km of Hanover and verified customer feedback on blow-in insulation and DeikeFLEXX-7 roof-tile joint sealing.",
  alternates: buildAlternates("references", "en"),
};

export default function EnglishReferencesPage() {
  return <ReferencesPageView locale="en" />;
}
