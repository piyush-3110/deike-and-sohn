import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "About Us & Showroom in Lehrte / Ahlten | DEIKE & SOHN GmbH",
  description:
    "Second-generation family business led by Stephan Deike: Mergelfeld 9a showroom with cutaway models, OKAL prefab home experience, and our comfort pledge.",
  alternates: buildAlternates("about", "en"),
};

export default function EnglishAboutPage() {
  return <AboutPageView locale="en" />;
}
