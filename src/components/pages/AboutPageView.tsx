import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Wind, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function AboutPageView({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Über uns & Ausstellung" : "About & Showroom" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Familienbetrieb in zweiter Generation — aus Lehrte / Ahlten für die Region."
                  : "A second-generation family business — based in Lehrte / Ahlten."}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                {locale === "de"
                  ? "Seit über 20 Jahren steht die Dachsanierung DEIKE & SOHN GmbH unter Leitung von Geschäftsführer Stephan Deike für termingerechte, saubere und technisch fundierte Einblasdämmung sowie Dachpfannen-Verstrichsanierung."
                  : "For over 20 years, Dachsanierung DEIKE & SOHN GmbH led by Managing Director Stephan Deike has stood for punctual, clean, technically sound blow-in insulation and roof-tile joint restoration."}
              </p>
            </div>
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-rule pt-5 lg:pt-0 lg:pl-8 space-y-2 text-sm">
              <p className="font-semibold text-pine">{BUSINESS.legalName}</p>
              <p className="text-muted">{BUSINESS.address.full}</p>
              <p className="font-mono text-xs text-moss">
                {BUSINESS.legal.registerCourt} · {BUSINESS.legal.registerNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom & Models */}
      <section className="bg-stone/50 py-16 sm:py-24 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-plaster">
              <Image
                src="/images/deike/showroom-materials.jpg"
                alt={
                  locale === "de"
                    ? "Ausstellungsmodelle und Dämmstoffe bei DEIKE & SOHN in Lehrte / Ahlten"
                    : "Cutaway models and insulation samples at DEIKE & SOHN in Lehrte / Ahlten"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
              {locale === "de"
                ? "Ausstellungsräume im Mergelfeld 9a — Technik zum Anfassen."
                : "Showroom at Mergelfeld 9a — building physics you can touch."}
            </h2>
            <p className="text-base leading-relaxed text-ink">
              {pick(BUSINESS.showroomNote, locale)}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              {locale === "de"
                ? "An originalgetreuen Dachpfannen- und Wandmodellen zeigt Ihnen Stephan Deike persönlich die Funktionsweise unseres Einblasdämmsystems DeikeTHERM, die Eigenschaften der verschiedenen Dämmstoffe sowie unsere Spezialisierung auf ältere Fertighäuser (z. B. OKAL)."
                : "Using true-to-scale roof-tile and masonry wall models, Stephan Deike personally explains our DeikeTHERM blow-in system, material differences, and our specialized experience with older prefabricated houses (such as OKAL)."}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS.contact.phoneHref}
                className="inline-flex items-center gap-2 bg-pine px-5 py-3.5 text-sm font-medium text-plaster hover:bg-moss tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.contact.phoneDisplay}
              </a>
              <Link
                href={routePath("contact", locale)}
                className="inline-flex items-center gap-2 border border-pine px-5 py-3.5 text-sm font-medium text-pine hover:bg-plaster"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {locale === "de" ? "Anfahrt & Kontakt" : "Directions & Contact"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wohlfühl-Versprechen & Indoor Climate Education */}
      <section className="bg-plaster py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
              {locale === "de"
                ? "Unser Wohlfühl-Versprechen: Dämmung und gesundes Raumklima gehören zusammen."
                : "Our Comfort Pledge: Insulation and healthy indoor climate go hand in hand."}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              {locale === "de"
                ? "Wir verbringen durchschnittlich über 60 % unserer Zeit in geschlossenen Räumen. Neben modernen, fugenlos eingeblasenen Dämmstoffen trägt auch das richtige Lüftungs- und Heizverhalten entscheidend zu einem schimmelfreien Zuhause bei."
                : "We spend over 60% of our time indoors on average. Alongside seamless modern insulation, proper ventilation and heating habits play a vital role in maintaining a mold-free home."}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-rule bg-stone/40 p-6 space-y-3">
              <Wind className="h-5 w-5 text-moss" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-pine">
                {locale === "de" ? "Richtiges Stoß- & Querlüften" : "Proper Shock & Cross Ventilation"}
              </h3>
              <p className="text-sm leading-relaxed text-ink">
                {locale === "de"
                  ? "Regelmäßiges Querlüften für 4–5 Minuten (mindestens morgens und abends) sowie gezieltes Stoßlüften sind deutlich wirksamer als dauerhaft gekippte Fenster — diese kühlen den Fenstersturz aus und begünstigen Schimmel."
                  : "Cross-ventilating for 4–5 minutes morning and evening is far more effective than leaving windows tilted all day — which cools lintels and encourages mold."}
              </p>
            </div>

            <div className="border border-rule bg-stone/40 p-6 space-y-3">
              <ShieldCheck className="h-5 w-5 text-moss" aria-hidden="true" />
              <h3 className="font-serif text-xl font-medium text-pine">
                {locale === "de" ? "Termingerecht & sauber" : "Punctual & Clean Execution"}
              </h3>
              <p className="text-sm leading-relaxed text-ink">
                {locale === "de"
                  ? "Kontinuierlich geschulte eigene Monteure halten zugesagte Termine zuverlässig ein, arbeiten sauber ohne Staubbelastung im Wohnraum und beantworten Ihre Fragen direkt vor Ort."
                  : "Continuously trained in-house technicians keep agreed schedules, work cleanly without indoor dust, and answer your questions directly on site."}
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 mt-14">
          <div className="border-t border-rule pt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif text-xl sm:text-2xl text-pine">
              {locale === "de"
                ? "Möchten Sie Ihr Gebäude persönlich mit Stephan Deike besprechen?"
                : "Would you like to discuss your home personally with Stephan Deike?"}
            </p>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex items-center gap-2 bg-pine px-6 py-4 text-sm font-medium text-plaster hover:bg-moss"
            >
              {locale === "de" ? "Kostenlosen Vor-Ort-Termin vereinbaren" : "Book Free On-Site Visit"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
