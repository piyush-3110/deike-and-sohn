import type { Metadata } from "next";
import { ServicesOverviewClient } from "@/components/services/ServicesOverviewClient";

export const metadata: Metadata = {
  title: "Leistungen | Bodenbeläge, Parkett, Estrich & Sonnenschutz in Bremen",
  description:
    "Alle Leistungen von Bloch Bodenbeläge & Parkett in Bremen: Parkett, Dielenböden, Laminat, Teppichboden, Linoleum, PVC-Beläge, Gummibeläge, Estricharbeiten und Sonnenschutzanlagen.",
  alternates: {
    canonical: "/leistungen",
  },
};

export default function ServicesPage() {
  return <ServicesOverviewClient />;
}
