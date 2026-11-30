import type { Metadata } from "next";
import { ServicesOverviewClient } from "@/components/services/ServicesOverviewClient";

export const metadata: Metadata = {
  title: "Leistungen | Fliesen-, Naturstein-, Bad- & Estricharbeiten in Bremen",
  description:
    "Alle Leistungen von Klevis Shehu Fliesenfachbetrieb in Bremen: Fliesenarbeiten, Badsanierung, Natursteinarbeiten, Bodenarbeiten, Estricharbeiten, Fugenarbeiten und Fußbodenheizung.",
  alternates: { canonical: "/leistungen" },
};

export default function ServicesPage() {
  return <ServicesOverviewClient />;
}
