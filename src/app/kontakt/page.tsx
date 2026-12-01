import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Kontakt | Dagal Dachdeckerei Bremen",
  description:
    "Kontakt zu Dagal Dachdeckerei in Bremen: Woltmershauser Str. 560, 28197 Bremen · Telefon +49 172 5140162.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return <ContactClient />;
}
