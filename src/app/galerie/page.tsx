import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Galerie & Materialwelten | Klevis Shehu Fliesenfachbetrieb Bremen",
  description:
    "Materialwelten und Gestaltungsbeispiele für Fliesen, Naturstein, Badsanierung und Feinsteinzeug von Klevis Shehu Fliesenfachbetrieb in Bremen.",
  alternates: { canonical: "/galerie" },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
