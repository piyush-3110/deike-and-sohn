import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function ServicesOverviewView({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Leistungen" : "Services" },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
              {locale === "de"
                ? "Unsere Leistungen für Einblasdämmung & Dachsanierung."
                : "Our blow-in insulation and roof-restoration services."}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              {locale === "de"
                ? "Vom zweischaligen Klinkermauerwerk über Dachschrägen, Hohldecken und begehbare Dachböden bis zur dauerelastischen Dachpfannen-Verstrichsanierung."
                : "From two-leaf clinker masonry to pitched roofs, hollow ceilings, walkable attics, and permanently elastic roof-tile joint restoration."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-plaster py-12 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 divide-y divide-rule">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 items-center"
            >
              <div className="lg:col-span-5">
                <Link
                  href={routePath(service.routeKey, locale)}
                  className="block relative aspect-[4/3] w-full overflow-hidden border border-rule bg-stone group"
                >
                  <Image
                    src={service.heroImage}
                    alt={pick(service.heroImageAlt, locale)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-moss">
                  <span className="border border-rule bg-stone px-2.5 py-1">{service.wlgSpec}</span>
                  <span className="text-muted">{pick(service.typicalDuration, locale)}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
                  <Link href={routePath(service.routeKey, locale)} className="hover:text-moss transition-colors">
                    {pick(service.title, locale)}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-muted max-w-2xl">
                  {pick(service.whatItIs, locale)}
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href={routePath(service.routeKey, locale)}
                    className="inline-flex items-center gap-2 bg-pine px-5 py-3 text-sm font-medium text-plaster hover:bg-moss"
                  >
                    {locale === "de" ? "Details & Ablauf ansehen" : "View Details & Process"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`${routePath("quote", locale)}?service=${service.id}`}
                    className="inline-flex items-center gap-2 border border-rule px-5 py-3 text-sm font-medium text-pine hover:bg-stone"
                  >
                    {locale === "de" ? "Angebot anfragen" : "Request Quote"}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Special Note: OKAL / Fertighäuser */}
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-6">
          <div className="border border-pine/20 bg-stone p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-2xl font-medium text-pine">
                {pick(BUSINESS.prefabSpecialty, locale)}
              </h2>
              <p className="text-sm sm:text-base text-muted">
                {locale === "de"
                  ? "Neben klassischen Massivhäusern verfügen wir über langjährige Erfahrung bei der nachträglichen Hohlraumdämmung von Fertighäusern (z. B. OKAL). Wir prüfen Ihren Wand- und Dachaufbau individuell vor Ort."
                  : "Alongside masonry homes, we have extensive experience retrofitting prefabricated houses (such as OKAL). We evaluate your wall and roof structure individually on site."}
              </p>
            </div>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex shrink-0 items-center gap-2 bg-pine px-6 py-4 text-sm font-medium text-plaster hover:bg-moss"
            >
              {locale === "de" ? "Kostenlosen Vor-Ort-Termin anfragen" : "Book Free On-Site Visit"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
