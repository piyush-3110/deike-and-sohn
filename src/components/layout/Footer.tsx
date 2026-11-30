"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, ArrowUpRight, Star } from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

export function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer className="bg-charcoal text-ivory border-t border-ivory/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-ivory/12">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ivory">
                {BUSINESS.name}
              </p>
              <p className="mt-2 text-sm text-ivory/70 max-w-md leading-relaxed">
                {t({
                  de: "Ihr Fliesenfachbetrieb in Bremen-Burglesum für präzise Fliesen-, Naturstein-, Bad-, Estrich- und Fugenarbeiten.",
                  en: "Your specialist tile contractor in Bremen-Burglesum for precision tiling, natural stone, bathrooms, screed, and grouting.",
                })}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-oak px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase text-white transition-colors hover:bg-ivory hover:text-charcoal-deep"
              >
                <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <LanguageToggle variant="dark" />
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-oak mb-5">
              {t({ de: "Leistungen", en: "Services" })}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-ivory/75">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/leistungen/${service.slug}`}
                    className="hover:text-ivory transition-colors"
                  >
                    {t(service.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-oak mb-5">
              {t({ de: "Kontakt", en: "Contact" })}
            </h2>
            <address className="not-italic space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-oak shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-ivory font-medium">{BUSINESS.owner}</p>
                  <p>{BUSINESS.street}</p>
                  <p>
                    {BUSINESS.postalCode} {BUSINESS.city}
                  </p>
                </div>
              </div>
              <div>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 tabular-nums hover:text-oak transition-colors"
                >
                  <Phone className="h-4 w-4 text-oak shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
              <div>
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-ivory/75 hover:text-oak transition-colors"
                >
                  <Star className="h-3.5 w-3.5 fill-oak text-oak" aria-hidden="true" />
                  <span>
                    {BUSINESS.googleRating} / 5 ({BUSINESS.googleReviewCount}{" "}
                    {locale === "de" ? "Google-Bewertungen" : "Google reviews"})
                  </span>
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.district}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/ueber-uns" className="hover:text-ivory transition-colors">
              {t({ de: "Über uns", en: "About" })}
            </Link>
            <Link href="/galerie" className="hover:text-ivory transition-colors">
              {t({ de: "Galerie", en: "Gallery" })}
            </Link>
            <Link href="/impressum" className="hover:text-ivory transition-colors">
              {t({ de: "Impressum", en: "Imprint" })}
            </Link>
            <Link href="/datenschutz" className="hover:text-ivory transition-colors">
              {t({ de: "Datenschutz", en: "Privacy Policy" })}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
