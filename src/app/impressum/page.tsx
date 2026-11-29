import type { Metadata } from "next";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Impressum | Bloch Bodenbeläge & Parkett Bremen",
  description: "Gesetzliche Anbieterkennzeichnung von Bloch Bodenbeläge & Parkett, Inhaber Frank Bloch, Bremen.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8">
        <div className="border-l-2 border-oak bg-ivory-warm p-4 text-xs leading-relaxed text-charcoal/80">
          <strong>Redaktioneller Hinweis vor Veröffentlichung:</strong> Die nachfolgenden Angaben wurden von der bestehenden Website bloch-boden.de übernommen. Bitte lassen Sie das Impressum (insbesondere zuständige Handwerkskammer, § 5 DDG und aktuelle Streitbeilegungshinweise) vor Livegang juristisch prüfen.
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Impressum
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-[1.75] text-charcoal/85">
          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Angaben zum Unternehmen</h2>
            <p className="font-medium text-charcoal">{BUSINESS.name}</p>
            <p>Inhaber: {BUSINESS.owner}</p>
            <p>{BUSINESS.street}</p>
            <p>
              {BUSINESS.postalCode} {BUSINESS.city}
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Kontakt</h2>
            <p>Telefon: {BUSINESS.phoneDisplay}</p>
            <p>E-Mail: {BUSINESS.email}</p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Umsatzsteuer- &amp; Wirtschafts-ID</h2>
            <p>Umsatzsteuer-Identifikationsnummer gem. § 27 a Umsatzsteuergesetz: {BUSINESS.vatId}</p>
            <p>Wirtschaftsidentifikationsnummer gem. § 139 c Abgabenordnung: {BUSINESS.businessId}</p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Verantwortlich für den Inhalt</h2>
            <p>
              Verantwortlicher i.S.d. § 55 Abs. 2 RStV (aktuell § 18 Abs. 2 MStV — bitte juristisch aktualisieren):{" "}
              {BUSINESS.owner}, {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">Haftungshinweis &amp; Urheberrecht</h2>
            <p>
              Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
            </p>
            <p>Fotos: Copyright {BUSINESS.owner}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
