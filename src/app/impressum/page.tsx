import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Impressum | Klevis Shehu Fliesenfachbetrieb Bremen",
  description: "Anbieterkennzeichnung für Klevis Shehu Fliesenfachbetrieb in Bremen-Burglesum.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8">
        <div className="border-l-2 border-oak bg-ivory-warm p-4 text-xs leading-relaxed text-charcoal/80">
          <strong>Wichtiger Hinweis vor Veröffentlichung:</strong> Da für {BUSINESS.name} bisher keine eigene Website bestand, müssen fehlende Pflichtangaben nach § 5 DDG (insbesondere offizielle Geschäfts-E-Mail, USt-IdNr. bzw. Steuernummer, zuständige Handwerkskammer Bremen sowie Berufsbezeichnung) vor dem Livegang vom Inhaber bestätigt und juristisch geprüft werden.
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Impressum
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-[1.75] text-charcoal/85">
          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Angaben gemäß § 5 DDG</h2>
            <p className="font-medium text-charcoal">{BUSINESS.name}</p>
            <p>Inhaber: {BUSINESS.owner}</p>
            <p>{BUSINESS.street}</p>
            <p>
              {BUSINESS.postalCode} {BUSINESS.city}
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Kontakt</h2>
            <p>Telefon (Mobil): {BUSINESS.phoneDisplay}</p>
            <p>Telefon (Festnetz, bitte bestätigen): {BUSINESS.landlineDisplay}</p>
            <p>E-Mail: [vom Inhaber vor Veröffentlichung zu ergänzen]</p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Umsatzsteuer-ID &amp; Handwerkskammer</h2>
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [vom Inhaber zu ergänzen]</p>
            <p>Zuständige Kammer / Berufsbezeichnung: [Handwerkskammer Bremen — vom Inhaber zu bestätigen]</p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)</h2>
            <p>
              {BUSINESS.owner}, {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
