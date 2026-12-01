import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "Über uns & Ausstellung in Lehrte / Ahlten | DEIKE & SOHN GmbH",
  description:
    "Familienbetrieb in zweiter Generation unter Stephan Deike: Ausstellungsräume im Mergelfeld 9a, OKAL-Fertighaus-Erfahrung und Wohlfühl-Versprechen.",
  alternates: buildAlternates("about", "de"),
};

export default function GermanAboutPage() {
  return <AboutPageView locale="de" />;
}
