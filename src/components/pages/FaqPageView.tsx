import React from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { FAQ_ENTRIES } from "@/lib/faq";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqPageJsonLd } from "@/components/seo/StructuredData";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export function FaqPageView({ locale }: { locale: Locale }) {
  return (
    <>
      <FaqPageJsonLd
        items={FAQ_ENTRIES.map((e) => ({
          question: pick(e.question, locale),
          answer: pick(e.answer, locale),
        }))}
      />

      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "FAQ & Förderung" : "FAQ & Funding" },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
              {locale === "de"
                ? "Häufige Fragen zur Einblasdämmung & Fördermöglichkeiten."
                : "Frequently asked questions on blow-in insulation & grants."}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              {locale === "de"
                ? "Klare Antworten auf die wichtigsten Fragen von Hausbesitzern zu Eignung, Bauzeit, Schimmelschutz, Dämmstoffen und staatlicher Förderung."
                : "Clear answers to homeowners' most important questions on building suitability, installation time, mold prevention, materials, and public incentives."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-plaster py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <FaqAccordion items={FAQ_ENTRIES} locale={locale} showCategories />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-rule bg-stone/60 p-6 space-y-4">
              <h2 className="font-serif text-xl font-medium text-pine">
                {locale === "de" ? "Hinweis zur Förderung (BEG / § 35c EStG)" : "Note on Grants & Tax Relief"}
              </h2>
              <p className="text-sm leading-relaxed text-ink">
                {locale === "de"
                  ? "Für energetische Einzelmaßnahmen durch einen Fachbetrieb bestehen grundsätzlich zwei Wege: die Zuschussförderung über das BAFA (BEG EM, Antrag vor Auftragsvergabe mit Energieeffizienz-Experten) oder die steuerliche Abschreibung nach § 35c EStG für selbstgenutzte Wohngebäude."
                  : "Energetic envelope upgrades by a specialist contractor generally have two pathways: BAFA direct grants (BEG EM, applied for before contracting with an energy advisor) or § 35c EStG tax relief for owner-occupied homes."}
              </p>
              <div className="flex items-start gap-2 border-t border-rule pt-4 text-xs text-muted">
                <Info className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <p>
                  {locale === "de"
                    ? "Förderbedingungen können sich ändern. Verbindliche Auskunft zu Ihrem individuellen Anspruch erteilt ein zertifizierter Energieeffizienz-Experte bzw. Ihr Steuerberater."
                    : "Program rules are subject to change. Binding eligibility guidance is provided by a certified energy efficiency expert or your tax advisor."}
                </p>
              </div>
            </div>

            <div className="border border-pine bg-pine text-plaster p-6 space-y-4">
              <h2 className="font-serif text-xl font-medium">
                {locale === "de" ? "Noch eine konkrete Frage zu Ihrem Haus?" : "Have a specific question about your property?"}
              </h2>
              <p className="text-sm text-plaster/80">
                {locale === "de"
                  ? "Wir klären die technische Eignung kostenlos und unverbindlich direkt an Ihrem Objekt."
                  : "We verify technical suitability free of charge directly at your property."}
              </p>
              <Link
                href={routePath("quote", locale)}
                className="inline-flex w-full items-center justify-center gap-2 bg-plaster px-5 py-3.5 text-sm font-semibold text-pine hover:bg-moss-light"
              >
                {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
