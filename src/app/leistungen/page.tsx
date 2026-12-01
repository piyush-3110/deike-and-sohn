import type { Metadata } from "next";
import { ServicesOverviewClient } from "@/components/services/ServicesOverviewClient";

export const metadata: Metadata = {
  title: "Leistungen | Dachdeckerei, Dachreparatur, Flachdach & Trockenbau Bremen",
  description:
    "Alle Leistungen von Dagal Dachdeckerei in Bremen seit 1993: Steildach, Dachreparatur, Flachdachabdichtung, Dachdämmung, Trockenbau sowie Pflaster- & Zaunarbeiten.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return <ServicesOverviewClient />;
}
