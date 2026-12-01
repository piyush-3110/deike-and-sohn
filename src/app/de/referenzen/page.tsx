import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ReferencesPageView } from "@/components/pages/ReferencesPageView";

export const metadata: Metadata = {
  title: "Referenzen & Kundenstimmen Raum Hannover | DEIKE & SOHN",
  description:
    "Einsatzgebiet im Umkreis von rund 100 km um Hannover sowie verifizierte Kundenmeinungen zur Einblasdämmung und Dachpfannen-Verstrichsanierung.",
  alternates: buildAlternates("references", "de"),
};

export default function GermanReferencesPage() {
  return <ReferencesPageView locale="de" />;
}
