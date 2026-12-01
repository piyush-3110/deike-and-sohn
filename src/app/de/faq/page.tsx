import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { FaqPageView } from "@/components/pages/FaqPageView";

export const metadata: Metadata = {
  title: "FAQ & Förderung (BAFA / § 35c EStG) Einblasdämmung | DEIKE & SOHN",
  description:
    "Häufige Fragen zu Eignung, Schimmelschutz, Dauer, Dachboden-Nutzung, OKAL-Fertighäusern und staatlicher Förderung für Einblasdämmung.",
  alternates: buildAlternates("faq", "de"),
};

export default function GermanFaqPage() {
  return <FaqPageView locale="de" />;
}
