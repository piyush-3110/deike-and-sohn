import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Kontakt | Klevis Shehu Fliesenfachbetrieb Bremen",
  description:
    "Kontakt zu Klevis Shehu Fliesenfachbetrieb: Swinemünder Str. 6a, 28717 Bremen-Burglesum · Telefon +49 176 64850008.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return <ContactClient />;
}
