import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Galerie & Referenzen | Bloch Bodenbeläge & Parkett Bremen",
  description:
    "Ausgewählte Referenzarbeiten von Bloch Bodenbeläge & Parkett in Bremen: Flughafen Bremen, Arztpraxis, Badezimmer und Wohnraum-Verlegungen.",
  alternates: {
    canonical: "/galerie",
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
