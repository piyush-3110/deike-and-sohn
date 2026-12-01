import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: "Einblasdämmung Hannover & Lehrte | DEIKE & SOHN GmbH — Meine Dämmung",
  description:
    "Nachträgliche Einblasdämmung, Kerndämmung, Dachboden-, Dachschrägen- & Kniestockdämmung sowie Dachpfannen-Verstrichsanierung im Raum Hannover. Kostenloser Vor-Ort-Termin.",
  alternates: buildAlternates("home", "de"),
};

export default function GermanHomePage() {
  return <HomePageView locale="de" />;
}
