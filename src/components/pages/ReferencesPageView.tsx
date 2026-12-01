import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { VERIFIED_TESTIMONIALS } from "@/lib/testimonials";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function ReferencesPageView({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Referenzen & Kundenstimmen" : "References & Reviews" },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
              {locale === "de"
                ? "Abgeschlossene Projekte & verifizierte Kundenstimmen."
                : "Completed regional projects & verified customer feedback."}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              {locale === "de"
                ? "Von unserem Firmensitz in Lehrte / Ahlten aus betreuen wir Hausbesitzer im Umkreis von rund 100 km um Hannover — mit ehrlicher Beratung, sauberer Ausführung und dokumentierter Kundenzufriedenheit."
                : "From our base in Lehrte / Ahlten, we serve homeowners within an approx. 100 km radius around Hanover — with honest advice, clean workmanship, and documented client satisfaction."}
            </p>
          </div>
        </div>
      </section>

      {/* Regional Service Coverage */}
      <section className="bg-stone/50 py-16 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
              {locale === "de"
                ? "Einsatzgebiet: Rund 100 km um Hannover"
                : "Service Area: Approx. 100 km around Hanover"}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              {locale === "de"
                ? "Unsere Montageteams sind täglich in der Region Hannover und den angrenzenden Landkreisen Niedersachsens im Einsatz — von der Kerndämmung klassischer Klinkerhäuser bis zur Dachbodendämmung und Verstrichsanierung."
                : "Our in-house teams operate daily across Greater Hanover and neighboring Lower Saxony districts — from clinker cavity wall insulation to attic flooring and roof-tile joint sealing."}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {BUSINESS.serviceHubs.map((hub) => (
              <div
                key={hub}
                className="flex items-center gap-2 border border-rule bg-plaster px-4 py-3 text-sm font-medium text-pine"
              >
                <MapPin className="h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <span>{hub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Testimonials */}
      <section className="bg-plaster py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine mb-10">
            {locale === "de" ? "Verifizierte Kundenmeinungen" : "Verified Customer Testimonials"}
          </h2>

          <div className="space-y-6">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 border border-rule bg-white p-6 sm:p-8"
              >
                <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-rule pb-4 lg:pb-0 lg:pr-6">
                  <p className="font-serif text-xl font-medium text-pine">
                    {item.author}
                  </p>
                  <p className="text-sm text-moss font-medium">{item.location}</p>
                  <p className="text-xs text-ink pt-1">{pick(item.projectType, locale)}</p>
                  <p className="font-mono text-[11px] text-muted pt-1">{item.year}</p>
                </div>
                <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                  <p className="text-base leading-relaxed text-ink">
                    „{pick(item.quote, locale)}“
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <CheckCircle2 className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                    {pick(item.sourceNote, locale)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 border border-pine bg-pine text-plaster p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                {locale === "de"
                  ? "Ihr Haus im Raum Hannover professionell dämmen lassen?"
                  : "Planning to insulate your home in Greater Hanover?"}
              </h2>
              <p className="text-sm sm:text-base text-plaster/80">
                {locale === "de"
                  ? "Fordern Sie jetzt Ihr kostenloses, unverbindliches Angebot an oder vereinbaren Sie eine Besichtigung vor Ort."
                  : "Request your free, non-binding quote today or schedule an on-site inspection."}
              </p>
            </div>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex shrink-0 items-center gap-2 bg-plaster px-6 py-4 text-sm font-semibold text-pine hover:bg-moss-light"
            >
              {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
