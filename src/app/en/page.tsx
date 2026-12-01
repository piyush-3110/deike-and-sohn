import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { HomePageView } from "@/components/pages/HomePageView";

export const metadata: Metadata = {
  title: "Blow-In Insulation Hanover & Lehrte | DEIKE & SOHN GmbH — Meine Dämmung",
  description:
    "Retrofitted cavity wall, pitched roof, hollow ceiling, attic floor, and knee wall insulation plus DeikeFLEXX-7 roof-tile joint sealing in Greater Hanover. Free on-site visit.",
  alternates: buildAlternates("home", "en"),
};

export default function EnglishHomePage() {
  return <HomePageView locale="en" />;
}
