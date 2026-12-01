import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { MaterialsPageView } from "@/components/pages/MaterialsPageView";

export const metadata: Metadata = {
  title: "Insulation Materials Compared — Cellulose, Mineral Wool & EPS | DEIKE & SOHN",
  description:
    "Compare cellulose, stone wool, glass wool, graphite EPS beads (from 30 mm), and DeikeFLEXX-7 roof-tile joint sealing installed by DEIKE & SOHN.",
  alternates: buildAlternates("materials", "en"),
};

export default function EnglishMaterialsPage() {
  return <MaterialsPageView locale="en" />;
}
