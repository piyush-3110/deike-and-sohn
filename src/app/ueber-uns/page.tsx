import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Über uns | Klevis Shehu Fliesenfachbetrieb Bremen",
  description:
    "Lernen Sie Klevis Shehu Fliesenfachbetrieb in Bremen-Burglesum kennen: Fachbetrieb für Fliesen-, Platten-, Mosaik-, Naturstein- und Estricharbeiten.",
  alternates: { canonical: "/ueber-uns" },
};

export default function AboutPage() {
  return <AboutClient />;
}
