import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { LanguageToggle } from "./LanguageToggle";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-pine-deep text-plaster border-t border-plaster/10">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Company Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-plaster/20 bg-pine">
                <svg viewBox="0 0 64 64" fill="none" className="h-7 w-7" aria-hidden="true">
                  <path d="M12 31L32 14L52 31" stroke="#F5F3EE" strokeWidth="4" strokeLinecap="square" />
                  <path d="M19 31V50H45V31" stroke="#F5F3EE" strokeWidth="3.5" strokeLinecap="square" />
                  <rect x="26" y="34" width="12" height="16" fill="#4E733B" />
                  <path d="M22 28L32 19.5L42 28" stroke="#A34E2E" strokeWidth="3" strokeLinecap="square" />
                </svg>
              </span>
              <div>
                <p className="font-serif text-xl font-medium text-plaster">
                  {BUSINESS.legalName}
                </p>
                <p className="text-xs tracking-[0.14em] uppercase text-plaster/65">
                  {BUSINESS.brandName} · {BUSINESS.systems.blowIn}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-plaster/75 max-w-sm">
              {locale === "de"
                ? "Fachbetrieb in zweiter Generation für nachträgliche Einblasdämmung, Kerndämmung und Dachpfannen-Verstrichsanierung im Raum Hannover und Niedersachsen."
                : "Second-generation specialist for retrofitted blow-in insulation, cavity wall insulation, and roof-tile joint restoration across Hanover and Lower Saxony."}
            </p>

            <div className="space-y-2.5 text-sm text-plaster/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-moss-light" aria-hidden="true" />
                <span>
                  {BUSINESS.address.street}
                  <br />
                  {BUSINESS.address.postalCode} {BUSINESS.address.city} {BUSINESS.address.district}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-moss-light" aria-hidden="true" />
                <a
                  href={BUSINESS.contact.phoneHref}
                  className="hover:text-moss-light transition-colors tabular-nums"
                >
                  {BUSINESS.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-moss-light" aria-hidden="true" />
                <a
                  href={BUSINESS.contact.emailHref}
                  className="hover:text-moss-light transition-colors"
                >
                  {BUSINESS.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-medium text-plaster mb-4">
              {locale === "de" ? "Dämmverfahren" : "Insulation Services"}
            </h2>
            <ul className="space-y-2.5 text-sm text-plaster/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={routePath(service.routeKey, locale)}
                    className="hover:text-plaster transition-colors"
                  >
                    {pick(service.shortTitle, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={routePath("materials", locale)}
                  className="hover:text-plaster transition-colors"
                >
                  {locale === "de" ? "Dämmstoffe im Überblick" : "Insulation Materials"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Info Column */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-medium text-plaster mb-4">
              {locale === "de" ? "Unternehmen" : "Company"}
            </h2>
            <ul className="space-y-2.5 text-sm text-plaster/75">
              <li>
                <Link href={routePath("blowIn", locale)} className="hover:text-plaster transition-colors">
                  {locale === "de" ? "Einblasdämmung" : "Blow-In Method"}
                </Link>
              </li>
              <li>
                <Link href={routePath("about", locale)} className="hover:text-plaster transition-colors">
                  {locale === "de" ? "Über uns & Ausstellung" : "About & Showroom"}
                </Link>
              </li>
              <li>
                <Link href={routePath("references", locale)} className="hover:text-plaster transition-colors">
                  {locale === "de" ? "Referenzen & Stimmen" : "References & Reviews"}
                </Link>
              </li>
              <li>
                <Link href={routePath("faq", locale)} className="hover:text-plaster transition-colors">
                  {locale === "de" ? "FAQ & Förderung" : "FAQ & Funding"}
                </Link>
              </li>
              <li>
                <Link href={routePath("contact", locale)} className="hover:text-plaster transition-colors">
                  {locale === "de" ? "Kontakt" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Regional Coverage & CTA Column */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="font-serif text-lg font-medium text-plaster">
              {locale === "de" ? "Einsatzgebiet" : "Service Area"}
            </h2>
            <p className="text-sm leading-relaxed text-plaster/75">
              {locale === "de"
                ? `Ab unserem Standort in Lehrte / Ahlten betreuen wir Eigentümer im Umkreis von ${BUSINESS.serviceRadius.de.toLowerCase()} — unter anderem in:`
                : `From our base in Lehrte / Ahlten, we serve homeowners within ${BUSINESS.serviceRadius.en.toLowerCase()} — including:`}
            </p>
            <p className="text-xs leading-relaxed text-plaster/65">
              {BUSINESS.serviceHubs.join(" · ")}
            </p>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex items-center gap-2 border border-plaster/30 bg-pine px-4 py-2.5 text-sm font-medium text-plaster transition-colors hover:bg-moss hover:border-moss"
            >
              {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-plaster/15 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-plaster/65">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {BUSINESS.legalName}</span>
            <span className="font-mono text-[11px]">{BUSINESS.legal.registerCourt} · {BUSINESS.legal.registerNumber}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href={routePath("imprint", locale)} className="hover:text-plaster transition-colors">
              {locale === "de" ? "Impressum" : "Imprint"}
            </Link>
            <Link href={routePath("privacy", locale)} className="hover:text-plaster transition-colors">
              {locale === "de" ? "Datenschutz" : "Privacy Policy"}
            </Link>
            <LanguageToggle locale={locale} inverted />
          </div>
        </div>
      </div>
    </footer>
  );
}
