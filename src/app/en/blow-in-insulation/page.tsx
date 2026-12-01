import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { BlowInPageView } from "@/components/pages/BlowInPageView";

export const metadata: Metadata = {
  title: "Blow-In Insulation & Benefits — Seamless Without Demolition | DEIKE & SOHN",
  description:
    "How DeikeTHERM blow-in insulation works: minimal invasive access, 1–2 day installation, heritage-safe retrofits, indoor comfort, and mold prevention.",
  alternates: buildAlternates("blowIn", "en"),
};

export default function EnglishBlowInPage() {
  return <BlowInPageView locale="en" />;
}
