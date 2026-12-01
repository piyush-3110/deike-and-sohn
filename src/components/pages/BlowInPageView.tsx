import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ExplodedInsulationSection } from "@/components/insulation3d/ExplodedInsulationSection";

export function BlowInPageView({ locale }: { locale: Locale }) {
  const advantages = [
    {
      title: { de: "Lückenlos ohne Kältebrücken", en: "Gap-Free Without Thermal Bridges" },
      body: {
        de: "Lose Dämmflocken und -granulate erreichen kleinste Winkel, Spalten und Unebenheiten, an denen herkömmliche Matten scheitern. Luftkonvektion im Hohlraum wird vollständig unterbunden.",
        en: "Loose flakes and granules reach tightest angles and irregular timber where mats fail, eliminating air convection inside cavities.",
      },
    },
    {
      title: { de: "Minimale Eingriffe & Denkmalschutz", en: "Minimal Invasive Access & Heritage Safe" },
      body: {
        de: "In zweischaligem Mauerwerk genügen 18–24 mm kleine Bohrungen in den Mauerfugen; bei Dachschrägen und Hohldecken werden 60–100 mm Einblasöffnungen genutzt. Die Hausoptik bleibt unverändert.",
        en: "Two-leaf masonry requires only 18–24 mm holes in mortar joints; roofs and hollow ceilings use 60–100 mm ports. Exterior architecture remains unaltered.",
      },
    },
    {
      title: { de: "In 1–2 Tagen ohne Baustelle", en: "Completed in 1–2 Days Without Mess" },
      body: {
        de: "Kein Gerüst, kein wochenlanger Baulärm und kein Schmutz in der Wohnung: Der Dämmstoff wird über Schläuche direkt von außen aus unserer mobilen Einblasmaschine eingebracht.",
        en: "No scaffolding, no weeks of construction noise, and no indoor dust: material is conveyed directly from our mobile blowing unit outside.",
      },
    },
    {
      title: { de: "Behagliches Raumklima & Schimmelschutz", en: "Healthy Indoor Climate & Mold Prevention" },
      body: {
        de: "Wärmere Innenwandoberflächen im Winter und verzögerte Hitzeaufnahme im Sommer sorgen für angenehmes Wohnklima. In Verbindung mit richtigem Stoßlüften wird Schimmelbildung wirksam vorgebeugt.",
        en: "Warmer inner wall surfaces in winter and slower summer heat transfer create year-round comfort while helping prevent mold alongside proper ventilation.",
      },
    },
  ];

  return (
    <>
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Einblasdämmung" : "Blow-In Insulation" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-5">
              <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Einblasdämmung — fugenlose Wärmedämmung für Hohlräume."
                  : "Blow-in insulation — seamless thermal protection for building cavities."}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
                {locale === "de"
                  ? "Mit unserem Einblassystem DeikeTHERM dämmen wir bestehende Luftschichten und Hohlräume in Mauerwerk, Dachschrägen, Hohldecken, Dachböden und Kniestöcken wirtschaftlich, setzungssicher und sauber."
                  : "With our DeikeTHERM blow-in system, we insulate existing air gaps and cavities in masonry walls, pitched roofs, hollow ceilings, attics, and knee walls cleanly and without settling."}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end gap-3 border-t lg:border-t-0 lg:border-l border-rule pt-6 lg:pt-0 lg:pl-8">
              <p className="text-xs font-mono text-moss">18–24 mm Mauerfuge · 60–100 mm Dach/Decke</p>
              <p className="text-sm text-ink">
                {locale === "de"
                  ? "Unsicher, ob Ihr Haus geeignet ist? Wir prüfen den genauen Bauteilaufbau kostenlos vor Ort."
                  : "Unsure if your house qualifies? We inspect your exact construction free of charge on site."}
              </p>
              <Link
                href={routePath("quote", locale)}
                className="inline-flex items-center justify-center gap-2 bg-pine px-5 py-3.5 text-sm font-medium text-plaster hover:bg-moss"
              >
                {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="bg-stone/50 py-16 sm:py-24 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-medium text-pine mb-10">
            {locale === "de" ? "Vorteile einer Einblasdämmung" : "Advantages of Blow-In Insulation"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-rule">
            {advantages.map((adv, idx) => (
              <div
                key={idx}
                className="border-b border-rule md:odd:border-r py-8 md:odd:pr-10 md:even:pl-10 space-y-3"
              >
                <div className="flex items-center gap-2.5 text-moss">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-pine">
                    {pick(adv.title, locale)}
                  </h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-muted">
                  {pick(adv.body, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Model */}
      <ExplodedInsulationSection locale={locale} />

      {/* Direct Links to Services & Materials */}
      <section className="bg-plaster py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-rule">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
              {locale === "de" ? "Alle Anwendungsbereiche im Detail" : "Explore All Application Areas"}
            </h2>
            <Link
              href={routePath("materials", locale)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-moss hover:text-pine"
            >
              {locale === "de" ? "Zu den Dämmstoffen" : "View Insulation Materials"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="divide-y divide-rule">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={routePath(service.routeKey, locale)}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 hover:text-moss"
              >
                <span className="font-serif text-xl text-pine group-hover:text-moss">
                  {pick(service.title, locale)}
                </span>
                <span className="inline-flex items-center gap-3 text-xs font-mono text-muted">
                  <span>{service.wlgSpec}</span>
                  <ArrowRight className="h-4 w-4 text-pine group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
