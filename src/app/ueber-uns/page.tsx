import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Über uns | Frank Bloch — Bloch Bodenbeläge & Parkett Bremen",
  description:
    "Lernen Sie Frank Bloch und Bloch Bodenbeläge & Parkett in Bremen kennen: Über 35 Jahre Erfahrung, persönliche Beratung und fachgerechte Bodenverlegung.",
  alternates: {
    canonical: "/ueber-uns",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
