import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ServicesOverviewView } from "@/components/pages/ServicesOverviewView";

export const metadata: Metadata = {
  title: "Leistungen: Einblasdämmung & Dachsanierung Hannover | DEIKE & SOHN",
  description:
    "Alle Leistungen von DEIKE & SOHN GmbH: Hohlmauer- & Kerndämmung, Hohldecken, Dachboden, Dachschrägen, Kniestock und Dachpfannen-Verstrichsanierung.",
  alternates: buildAlternates("services", "de"),
};

export default function GermanServicesPage() {
  return <ServicesOverviewView locale="de" />;
}
