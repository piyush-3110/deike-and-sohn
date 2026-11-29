import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Kontakt | Bloch Bodenbeläge & Parkett Bremen",
  description:
    "Kontaktieren Sie Frank Bloch in Bremen: Arster Heerstr. 42, 28279 Bremen · Telefon +49 421 87189503 · E-Mail office@frank-bloch.de.",
  alternates: {
    canonical: "/kontakt",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
