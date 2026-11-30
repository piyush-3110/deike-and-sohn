import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Klevis Shehu Fliesenfachbetrieb Bremen",
  description: "Hinweise zum Datenschutz gemäß DSGVO für Klevis Shehu Fliesenfachbetrieb in Bremen.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8">
        <div className="border-l-2 border-oak bg-ivory-warm p-4 text-xs leading-relaxed text-charcoal/80">
          <strong>Redaktioneller Hinweis vor Veröffentlichung:</strong> Diese Datenschutzerklärung dient als strukturierter Entwurf. Bitte ergänzen Sie vor dem Livegang den konkreten Hosting-Anbieter, die offizielle E-Mail-Adresse sowie den E-Mail-Versanddienstleister und lassen Sie den Text juristisch prüfen.
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Datenschutzerklärung
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-[1.75] text-charcoal/85">
          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">1. Verantwortlicher</h2>
            <p>{BUSINESS.name}</p>
            <p>{BUSINESS.owner}</p>
            <p>
              {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </p>
            <p>Telefon: {BUSINESS.phoneDisplay}</p>
            <p>
              Weitere Angaben siehe{" "}
              <Link href="/impressum" className="underline hover:text-oak-dark">
                Impressum
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">2. Verarbeitung von Kontakt- &amp; Angebotsanfragen</h2>
            <p>
              Wenn Sie uns per Telefon oder über ein Formular auf dieser Website kontaktieren, werden Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage sowie zur Durchführung vorvertraglicher Maßnahmen gemäß Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO verarbeitet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">3. Externe Links (Google Maps &amp; Google-Bewertungen)</h2>
            <p>
              Diese Website bindet keine externen Tracking-Skripte oder Google-Maps-iFrames ohne Einwilligung ein. Verweise auf Google Maps und das Google-Unternehmensprofil erfolgen als normale externe Links; erst beim Anklicken gelten die Datenschutzbestimmungen von Google.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">4. Ihre Betroffenenrechte</h2>
            <p>
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO) und Beschwerde bei der zuständigen Datenschutz-Aufsichtsbehörde (Die Landesbeauftragte für Datenschutz und Informationsfreiheit der Freien Hansestadt Bremen).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
