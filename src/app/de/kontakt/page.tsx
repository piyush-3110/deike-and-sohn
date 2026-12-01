import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ContactPageView } from "@/components/pages/ContactPageView";

export const metadata: Metadata = {
  title: "Kontakt & Ausstellung Lehrte / Ahlten | DEIKE & SOHN GmbH",
  description:
    "Kontakt zu Dachsanierung DEIKE & SOHN GmbH, Mergelfeld 9a, 31275 Lehrte OT Ahlten. Telefon 05132 / 58 66 066 — kostenlosen Vor-Ort-Termin vereinbaren.",
  alternates: buildAlternates("contact", "de"),
};

export default function GermanContactPage() {
  return <ContactPageView locale="de" />;
}
