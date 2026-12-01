import React from "react";
import { BUSINESS } from "@/lib/business";
import type { Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function ImprintPageView({ locale }: { locale: Locale }) {
  return (
    <section className="bg-plaster py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
            { label: locale === "de" ? "Impressum" : "Imprint" },
          ]}
        />

        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-pine">
          {locale === "de" ? "Impressum" : "Imprint (Legal Notice)"}
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-ink border-t border-rule pt-8">
          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              {BUSINESS.legalName}
            </h2>
            <p>
              {BUSINESS.address.street}
              <br />
              {BUSINESS.address.postalCode} {BUSINESS.address.city} {BUSINESS.address.district}
              <br />
              {BUSINESS.address.country}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              {locale === "de" ? "Vertretungsberechtigter Geschäftsführer" : "Managing Director"}
            </h2>
            <p>{BUSINESS.managingDirector}</p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              {locale === "de" ? "Kontakt" : "Contact"}
            </h2>
            <p>
              Telefon: {BUSINESS.contact.phoneDisplay}
              <br />
              Telefax: {BUSINESS.contact.faxDisplay}
              <br />
              E-Mail: {BUSINESS.contact.email}
              <br />
              Internet: {BUSINESS.displayDomain}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              {locale === "de" ? "Registereintrag & Steuerdaten" : "Commercial Register & Tax Details"}
            </h2>
            <p>
              Registergericht: {BUSINESS.legal.registerCourt}
              <br />
              Registernummer: <span className="font-mono text-sm">{BUSINESS.legal.registerNumber}</span>
              <br />
              Steuer- / USt-Angabe (gemäß Bestandseintrag):{" "}
              <span className="font-mono text-sm">{BUSINESS.legal.taxNumberOnRecord}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrivacyPageView({ locale }: { locale: Locale }) {
  return (
    <section className="bg-plaster py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
            { label: locale === "de" ? "Datenschutzerklärung" : "Privacy Policy" },
          ]}
        />

        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-pine">
          {locale === "de" ? "Datenschutzerklärung" : "Privacy Policy"}
        </h1>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-ink border-t border-rule pt-8">
          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              1. {locale === "de" ? "Verantwortlicher (Art. 4 Abs. 7 DSGVO)" : "Data Controller (GDPR Art. 4(7))"}
            </h2>
            <p>
              {BUSINESS.legalName}, {BUSINESS.address.full}, {BUSINESS.address.country}
              <br />
              Tel.: {BUSINESS.contact.phoneDisplay} · E-Mail: {BUSINESS.contact.email}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              2. {locale === "de" ? "SSL-/TLS-Verschlüsselung & Server-Logfiles" : "SSL/TLS Encryption & Server Logs"}
            </h2>
            <p className="text-muted">
              {locale === "de"
                ? "Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Beim rein informatorischen Besuch werden technisch notwendige Server-Logdaten (aufgerufene Seite, Datum/Uhrzeit, Browsertyp, Betriebssystem, Referrer, IP-Adresse) gemäß Art. 6 Abs. 1 lit. f DSGVO zur Gewährleistung von Stabilität und Sicherheit verarbeitet."
                : "This website uses SSL/TLS encryption for security. During purely informational browsing, technically required server logs (requested URL, timestamp, browser, OS, referrer, IP address) are processed under GDPR Art. 6(1)(f) to ensure stability and security."}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              3. {locale === "de" ? "Kontakt- & Angebotsformular" : "Contact & Quote Enquiries"}
            </h2>
            <p className="text-muted">
              {locale === "de"
                ? "Wenn Sie uns über das Angebots- oder Kontaktformular bzw. per E-Mail kontaktieren, werden Ihre Angaben (einschließlich freiwillig übermittelter Gebäudefotos) ausschließlich zur Bearbeitung Ihrer Anfrage sowie zur Vorbereitung eines unverbindlichen Angebots verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Ihre Daten werden gelöscht, sobald Ihr Anliegen abschließend geklärt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen."
                : "When you contact us via our quote or contact forms or email, your submitted information (including any voluntarily uploaded property photos) is processed solely to handle your enquiry and prepare a non-binding quote under GDPR Art. 6(1)(b) and (f), and deleted once no longer required unless statutory retention applies."}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-medium text-pine mb-2">
              4. {locale === "de" ? "Ihre Betroffenenrechte" : "Your Rights Under GDPR"}
            </h2>
            <p className="text-muted">
              {locale === "de"
                ? "Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO), Widerspruch (Art. 21 DSGVO) sowie Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO)."
                : "You have the right to access (Art. 15), rectify (Art. 16), erase (Art. 17), restrict processing (Art. 18), data portability (Art. 20), object (Art. 21), and lodge a complaint with a supervisory authority (Art. 77 GDPR)."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
