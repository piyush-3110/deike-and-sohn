import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { MaterialsPageView } from "@/components/pages/MaterialsPageView";

export const metadata: Metadata = {
  title: "Dämmstoffe im Überblick — Zellulose, Mineralwolle & EPS | DEIKE & SOHN",
  description:
    "Vergleich moderner Einblasdämmstoffe: Zellulose, Steinwolle, Glaswolle, EPS-Granulat (ab 30 mm) und DeikeFLEXX-7 für Dachpfannen.",
  alternates: buildAlternates("materials", "de"),
};

export default function GermanMaterialsPage() {
  return <MaterialsPageView locale="de" />;
}
