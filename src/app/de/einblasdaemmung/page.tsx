import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { BlowInPageView } from "@/components/pages/BlowInPageView";

export const metadata: Metadata = {
  title: "Einblasdämmung & Vorteile — Lückenlos ohne Baustelle | DEIKE & SOHN",
  description:
    "Wie funktioniert Einblasdämmung (DeikeTHERM)? Alle Vorteile für Altbauten, Denkmalschutz, Raumklima und Schimmelschutz auf einen Blick.",
  alternates: buildAlternates("blowIn", "de"),
};

export default function GermanBlowInPage() {
  return <BlowInPageView locale="de" />;
}
