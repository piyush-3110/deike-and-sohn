import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Galerie & Dacharchitektur | Dagal Dachdeckerei Bremen",
  description:
    "Dacharchitektur und Materialstudien für Steildach, Flachdach, Dämmung und Dachausbau von Dagal Dachdeckerei in Bremen.",
  alternates: { canonical: "/galerie" },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
