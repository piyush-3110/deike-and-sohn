import type { Metadata } from "next";
import { buildAlternates } from "@/lib/i18n/routes";
import { ContactPageView } from "@/components/pages/ContactPageView";

export const metadata: Metadata = {
  title: "Contact & Showroom in Lehrte / Ahlten | DEIKE & SOHN GmbH",
  description:
    "Contact Dachsanierung DEIKE & SOHN GmbH, Mergelfeld 9a, 31275 Lehrte OT Ahlten. Telephone +49 5132 58 66 066 — book your free on-site visit.",
  alternates: buildAlternates("contact", "en"),
};

export default function EnglishContactPage() {
  return <ContactPageView locale="en" />;
}
