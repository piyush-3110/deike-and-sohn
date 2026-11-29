import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Bloch Bodenbeläge & Parkett Bremen",
  description: "Informationen zum Datenschutz und zur Datenverarbeitung gemäß DSGVO bei Bloch Bodenbeläge & Parkett.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-8">
        <div className="border-l-2 border-oak bg-ivory-warm p-4 text-xs leading-relaxed text-charcoal/80">
          <strong>Redaktioneller Hinweis vor Veröffentlichung:</strong> Diese Datenschutzerklärung basiert auf den bestehenden Angaben von bloch-boden.de. Bitte lassen Sie die vollständige DSGVO-Erklärung inklusive konkreter Angaben zu Hosting-Anbieter, E-Mail-Versand und etwaigen Analyse-Tools vor Veröffentlichung rechtlich prüfen.
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Datenschutzerklärung
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-[1.75] text-charcoal/85">
          <p>
            Um unsere Informationspflichten nach der Datenschutz-Grundverordnung (DSGVO) zu erfüllen, stellen wir Ihnen nachfolgend unsere Grundsätze der Datenverarbeitung bei der Firma {BUSINESS.name} dar.
          </p>

          <section className="space-y-1">
            <h2 className="font-serif text-2xl text-charcoal">
              1. Verantwortlicher für die Datenverarbeitung
            </h2>
            <p>{BUSINESS.name}</p>
            <p>{BUSINESS.owner}</p>
            <p>
              {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </p>
            <p>E-Mail: {BUSINESS.email}</p>
            <p>
              Weitere Angaben finden Sie in unserem{" "}
              <Link href="/impressum" className="underline hover:text-oak-dark">
                Impressum
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">
              2. Zwecke und Rechtsgrundlagen der Verarbeitung
            </h2>
            <p>
              Wenn wir personenbezogene Daten von Ihnen erhalten (z. B. über unser Kontakt- oder Angebotsformular, per E-Mail oder Telefon), verarbeiten wir diese grundsätzlich nur für die Zwecke, für die wir sie erhalten oder erhoben haben.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO)</li>
              <li>Erfüllung von Verträgen bzw. vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO)</li>
              <li>Erfüllung einer rechtlichen Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO)</li>
              <li>Interessenabwägung (Art. 6 Abs. 1 lit. f DSGVO)</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">3. Speicherdauer</h2>
            <p>
              Wir verarbeiten personenbezogene Daten nur solange, wie dies für den jeweiligen Zweck erforderlich ist. Soweit gesetzliche Aufbewahrungspflichten bestehen — z. B. im Handels- oder Steuerrecht — werden die betreffenden Daten für die Dauer der Aufbewahrungspflicht gespeichert und anschließend geprüft bzw. gelöscht.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-charcoal">4. Ihre Rechte als betroffene Person</h2>
            <p>
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO) und Widerspruch (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Datenschutz-Aufsichtsbehörde zu.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
