import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactPageView({ locale }: { locale: Locale }) {
  return (
    <section className="bg-plaster py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Breadcrumbs
          items={[
            { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
            { label: locale === "de" ? "Kontakt" : "Contact" },
          ]}
        />

        <div className="max-w-3xl space-y-4 pb-12">
          <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
            {locale === "de"
              ? "Kontakt & Terminvereinbarung in Lehrte / Ahlten."
              : "Contact & Appointments in Lehrte / Ahlten."}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted">
            {locale === "de"
              ? "Rufen Sie uns direkt an, schreiben Sie uns eine Nachricht oder vereinbaren Sie einen kostenlosen Vor-Ort-Termin bzw. Besuch unserer Ausstellungsräume."
              : "Call us directly, send a message, or schedule a free on-site inspection or showroom visit."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-rule bg-stone/60 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-medium text-pine">
                  {BUSINESS.legalName}
                </h2>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mt-1">
                  {BUSINESS.brandName}
                </p>
              </div>

              <div className="space-y-4 text-sm text-ink">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-moss" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-pine">
                      {BUSINESS.address.street}
                    </p>
                    <p>
                      {BUSINESS.address.postalCode} {BUSINESS.address.city} {BUSINESS.address.district}
                    </p>
                    <p className="text-muted">{BUSINESS.address.country}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                  <a
                    href={BUSINESS.contact.phoneHref}
                    className="font-semibold text-pine hover:text-moss tabular-nums"
                  >
                    {BUSINESS.contact.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                  <a
                    href={BUSINESS.contact.emailHref}
                    className="font-medium text-pine hover:text-moss"
                  >
                    {BUSINESS.contact.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-rule pt-5 text-xs leading-relaxed text-muted space-y-2">
                <p>{pick(BUSINESS.showroomNote, locale)}</p>
                <p>
                  {locale === "de" ? "Telefax:" : "Fax:"}{" "}
                  <span className="font-mono">{BUSINESS.contact.faxDisplay}</span>
                </p>
              </div>
            </div>

            <div className="border border-pine bg-pine text-plaster p-6 space-y-3">
              <p className="font-serif text-xl font-medium">
                {locale === "de" ? "Direkt ein Angebot kalkulieren lassen?" : "Looking for a structured quote?"}
              </p>
              <p className="text-xs leading-relaxed text-plaster/80">
                {locale === "de"
                  ? "Nutzen Sie unser Angebotsformular mit Bauteil-Auswahl, Baujahr und optionalem Foto-Upload."
                  : "Use our guided quote form with service selection, building year, and optional photo upload."}
              </p>
              <Link
                href={routePath("quote", locale)}
                className="inline-flex items-center gap-2 bg-plaster px-4 py-2.5 text-xs font-semibold text-pine hover:bg-moss-light"
              >
                {locale === "de" ? "Zum Angebotsformular" : "Go to Quote Form"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
