import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AGB | Bloch Bodenbeläge & Parkett Bremen",
  description: "Allgemeine Geschäftsbedingungen von Bloch Bodenbeläge & Parkett in Bremen.",
  alternates: { canonical: "/agb" },
};

export default function AgbPage() {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8">
        <div className="border-l-2 border-oak bg-ivory-warm p-4 text-xs leading-relaxed text-charcoal/80">
          <strong>Redaktioneller Hinweis vor Veröffentlichung:</strong> Diese Auszüge wurden von der bestehenden Website bloch-boden.de migriert. Bitte lassen Sie die vollständigen AGB vor Livegang rechtlich auf Aktualität (insbesondere B2C/B2B-Trennung) prüfen.
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Allgemeine Geschäftsbedingungen
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-[1.75] text-charcoal/85">
          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">1. Geltung</h2>
            <p>
              Alle unsere Lieferungen, Leistungen und Angebote erfolgen ausschließlich aufgrund dieser unserer AGB. AGB des Kunden/Lieferanten werden ausdrücklich widersprochen.
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">2. Angebote</h2>
            <p>
              Unsere Angebote sind stets freibleibend. Alle darin enthaltenen Angaben wie Maße, Gewichte, Abbildungen und Beschreibungen sind bestmöglich ermittelt, aber unverbindlich.
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">3. Preise</h2>
            <p>
              Wurde eine ausdrückliche schriftliche Preisvereinbarung nicht getroffen, gelten unsere am Tag der Auftragserteilung gültigen Preislisten zuzüglich Umsatzsteuer in gesetzlicher Höhe.
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">4. Lieferfristen</h2>
            <p>
              Lieferfristen gelten vorbehaltlich richtiger und rechtzeitiger Selbstbelieferung. Im Falle höherer Gewalt oder unverschuldeter Umstände verlängert sich die Lieferfrist in angemessenem Umfang.
            </p>
          </section>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">5. Gewährleistung</h2>
            <p>
              Es gelten die gesetzlichen Gewährleistungsregelungen einschließlich der zwingenden Fristen nach §§ 438 Abs. 1 Nr. 2, 479 Abs. 1 und 634a Abs. 1 Nr. 2 BGB.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
