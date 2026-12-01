import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Über uns | Dagal Dachdeckerei Bremen — Erfahrung seit 1993",
  description:
    "Lernen Sie Dagal Dachdeckerei in Bremen kennen: Langjährige Erfahrung seit 1993, 5,0 Sterne aus 55 Google-Bewertungen.",
  alternates: { canonical: "/ueber-uns" },
};

export default function AboutPage() {
  return <AboutClient />;
}
