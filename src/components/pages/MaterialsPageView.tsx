import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MaterialComparisonMatrix } from "@/components/materials/MaterialComparisonMatrix";

export function MaterialsPageView({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Dämmstoffe im Überblick" : "Insulation Materials" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Dämmstoffe im Überblick — gezielt auf Ihr Bauteil abgestimmt."
                  : "Insulation materials at a glance — matched precisely to your structure."}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                {locale === "de"
                  ? "DEIKE & SOHN verarbeitet moderne, bauaufsichtlich zugelassene Einblasdämmstoffe — Zellulose, Steinwolle, Glaswolle und graphitveredeltes EPS-Granulat — sowie das dauerelastische DeikeFLEXX-7 für Dachpfannen."
                  : "DEIKE & SOHN installs modern, building-approved blow-in materials — cellulose, stone wool, glass wool, and graphite EPS beads — plus permanently elastic DeikeFLEXX-7 for roof tiles."}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-stone">
                <Image
                  src="/images/deike/showroom-materials.jpg"
                  alt={
                    locale === "de"
                      ? "Übersicht der Dämmstoffe Zellulose, Steinwolle, Glaswolle und EPS-Granulat"
                      : "Overview of cellulose, stone wool, glass wool, and graphite EPS insulation materials"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-plaster py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <MaterialComparisonMatrix locale={locale} />

          <div className="mt-14 border border-rule bg-stone p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
                {locale === "de"
                  ? "Welcher Dämmstoff passt zu Ihrem Gebäude?"
                  : "Which material fits your building?"}
              </h2>
              <p className="text-sm sm:text-base text-muted">
                {locale === "de"
                  ? "Die Wahl hängt von Hohlraumstärke, Feuchteverhalten, Brandschutz und Bauweise ab. Wir beraten Sie neutral und kostenlos vor Ort."
                  : "Selection depends on cavity depth, moisture physics, fire rating, and construction type. We provide neutral, free on-site advice."}
              </p>
            </div>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex shrink-0 items-center gap-2 bg-pine px-6 py-4 text-sm font-medium text-plaster hover:bg-moss"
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
