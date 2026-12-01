import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, MapPin, ShieldCheck, Check, Compass } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { VERIFIED_TESTIMONIALS } from "@/lib/testimonials";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Reveal, ArchitecturalClipReveal } from "@/components/motion/Reveal";
import { ExplodedInsulationSection } from "@/components/insulation3d/ExplodedInsulationSection";

export function HomePageView({ locale }: { locale: Locale }) {
  const processSteps = [
    {
      title: { de: "Kostenloser Vor-Ort-Termin", en: "Free On-Site Inspection" },
      body: {
        de: "Geschäftsführer Stephan Deike prüft Ihr Gebäude persönlich — bei zweischaligem Mauerwerk inklusive endoskopischer Kontrolle der Luftschicht.",
        en: "Managing Director Stephan Deike inspects your building personally — including endoscopic cavity verification for two-leaf masonry.",
      },
    },
    {
      title: { de: "Materialneutrale Empfehlung", en: "Material-Neutral Advice" },
      body: {
        de: "Sie erhalten ein transparentes, unverbindliches Angebot mit dem bauphysikalisch passenden Dämmstoff — Zellulose, Steinwolle, Glaswolle oder EPS-Granulat.",
        en: "You receive a transparent, non-binding quote matching the right material to your building physics — cellulose, stone wool, glass wool, or EPS beads.",
      },
    },
    {
      title: { de: "Sauberer Einbau in 1–2 Tagen", en: "Clean 1–2 Day Installation" },
      body: {
        de: "Ohne Gerüst und ohne Schmutz im Wohnraum werden Hohlräume über Schläuche oder kleine Fugenbohrungen lückenlos und setzungssicher verfüllt.",
        en: "Without scaffolding or indoor dust, cavities are filled seamlessly and settlement-free via hoses or compact mortar-joint openings.",
      },
    },
    {
      title: { de: "Spürbares Wohlfühlklima", en: "Lasting Indoor Comfort" },
      body: {
        de: "Wärmere Innenwände im Winter, angenehmer Hitzeschutz im Sommer und dauerhafter Schutz der Bausubstanz — ergänzt durch unsere Lüftungstipps.",
        en: "Warmer inner walls in winter, stronger summer heat protection, and lasting structural care — paired with practical ventilation guidance.",
      },
    },
  ];

  return (
    <>
      {/* HERO — Asymmetric Architectural Editorial Composition */}
      <section className="relative border-b border-rule bg-plaster">
        <div className="mx-auto max-w-[1400px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <Reveal y={20}>
                <h1 className="font-serif text-[clamp(2.45rem,5.2vw,4.65rem)] font-medium leading-[1.03] tracking-[-0.025em] text-pine">
                  {locale === "de"
                    ? "Einblasdämmung mit Präzision — für ältere Häuser im Raum Hannover."
                    : "Precision blow-in insulation — crafted for existing homes around Hanover."}
                </h1>
              </Reveal>

              <Reveal delay={0.08} y={14}>
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
                  {locale === "de"
                    ? "Dachsanierung DEIKE & SOHN GmbH dämmt Hohlmauern, Dachschrägen, Hohldecken, Dachböden und Kniestöcke lückenlos in ein bis zwei Tagen — ohne Gerüst, ohne Abriss und ohne Schmutz im Wohnraum."
                    : "Dachsanierung DEIKE & SOHN GmbH insulates cavity walls, pitched roofs, hollow ceilings, attics, and knee walls seamlessly in one to two days — without scaffolding, demolition, or indoor mess."}
                </p>
              </Reveal>

              <Reveal delay={0.14} y={12}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={routePath("quote", locale)}
                    className="inline-flex items-center gap-2.5 bg-pine px-6 py-4 text-sm font-medium text-plaster transition-colors hover:bg-moss"
                  >
                    {locale === "de"
                      ? "Kostenloses Angebot anfordern"
                      : "Request a Free Quote"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href={routePath("contact", locale)}
                    className="inline-flex items-center gap-2.5 border border-pine px-6 py-4 text-sm font-medium text-pine transition-colors hover:bg-stone"
                  >
                    {locale === "de"
                      ? "Kostenlosen Vor-Ort-Termin vereinbaren"
                      : "Book Free On-Site Visit"}
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-rule pt-6 lg:pt-0 lg:pl-8 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-pine">{pick(BUSINESS.generation, locale)}</p>
                  <p className="text-muted mt-0.5">{pick(BUSINESS.experienceNote, locale)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-pine">
                    {locale === "de" ? "Ausstellungsräume in Lehrte / Ahlten" : "Showroom in Lehrte / Ahlten"}
                  </p>
                  <p className="text-muted mt-0.5">
                    {BUSINESS.address.full} · {pick(BUSINESS.serviceRadius, locale)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-pine">
                    {locale === "de" ? "Persönliche Beratung durch Stephan Deike" : "Personal advice from Stephan Deike"}
                  </p>
                  <a
                    href={BUSINESS.contact.phoneHref}
                    className="text-moss font-medium hover:underline tabular-nums"
                  >
                    {BUSINESS.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Architectural Hero Visual */}
          <ArchitecturalClipReveal className="mt-10 sm:mt-14 relative overflow-hidden border border-rule bg-stone">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full">
              <Image
                src="/images/deike/hero-clinker-house.jpg"
                alt={
                  locale === "de"
                    ? "Klassisches norddeutsches Klinkerhaus mit zweischaligem Mauerwerk und Tonpfannendach in Niedersachsen"
                    : "Classic Northern German clinker brick house with two-leaf masonry and clay tile roof in Lower Saxony"
                }
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1400px"
                className="object-cover"
              />
            </div>
          </ArchitecturalClipReveal>
        </div>
      </section>

      {/* SERVICES INDEX — Asymmetric Architectural List (no generic 3-col cards) */}
      <section className="bg-plaster py-20 sm:py-28 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-rule">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Sechs spezialisierte Verfahren für Mauerwerk, Decke und Dach."
                  : "Six specialized systems for masonry, ceilings, and roofs."}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end gap-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                {locale === "de"
                  ? "Jedes Gebäude hat eigene bauphysikalische Voraussetzungen. Wir stimmen Verfahren und Dämmstoff exakt auf Ihr Bauteil ab — einschließlich älterer Fertighäuser wie OKAL."
                  : "Every house has unique building physics. We match both the installation technique and material precisely to your structure — including older prefabricated homes such as OKAL."}
              </p>
              <div>
                <Link
                  href={routePath("services", locale)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:text-moss"
                >
                  {locale === "de" ? "Alle Leistungen vergleichen" : "Compare all services"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="divide-y divide-rule">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={routePath(service.routeKey, locale)}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 sm:py-9 items-center transition-colors hover:bg-stone/50 px-2 -mx-2"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-pine group-hover:text-moss transition-colors">
                    {pick(service.title, locale)}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    {pick(service.summary, locale)}
                  </p>
                </div>
                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4">
                  <span className="font-mono text-xs text-pine border border-rule bg-plaster px-2.5 py-1">
                    {service.wlgSpec}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-rule text-pine transition-colors group-hover:border-pine group-hover:bg-pine group-hover:text-plaster">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE 3D INTERACTIVE EXPLODED CUTAWAY */}
      <ExplodedInsulationSection locale={locale} />

      {/* MATERIAL-NEUTRAL SHOWROOM & DEIKETHERM / DEIKEFLEXX */}
      <section className="bg-stone py-20 sm:py-28 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <ArchitecturalClipReveal className="relative aspect-[3/2] w-full overflow-hidden border border-rule bg-plaster">
                <Image
                  src="/images/deike/showroom-materials.jpg"
                  alt={
                    locale === "de"
                      ? "Dämmstoffmuster in der Ausstellung: Zellulose, Steinwolle, Glaswolle, EPS-Granulat und Wandmodell"
                      : "Insulation material samples: cellulose, stone wool, glass wool, graphite EPS beads, and wall cutaway model"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                />
              </ArchitecturalClipReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Keine Universallösung — sondern der passende Dämmstoff für Ihr Haus."
                  : "Never one-size-fits-all — always the right material for your house."}
              </h2>
              <p className="text-base leading-relaxed text-ink">
                {locale === "de"
                  ? "Wir verarbeiten Zellulose, Steinwolle, Glaswolle und graphitveredeltes EPS-Granulat (ab 30 mm Luftschicht) sowie unser dauerelastisches DeikeFLEXX-7 für die Dachpfannen-Verstrichsanierung. In unseren Ausstellungsräumen in Lehrte / Ahlten können Sie alle Materialien und Schnittmodelle aus nächster Nähe prüfen."
                  : "We install cellulose, stone wool, glass wool, and graphite EPS beads (for cavities from 30 mm) alongside our permanently elastic DeikeFLEXX-7 roof-tile joint compound. At our Lehrte / Ahlten showroom you can inspect every material and cross-section model firsthand."}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-pine">
                {[
                  { de: "Zellulose (diffusionsoffen & Hitzeschutz)", en: "Cellulose (vapor-open & summer cooling)" },
                  { de: "Steinwolle (nicht brennbar bis 1000 °C)", en: "Stone wool (non-combustible up to 1000 °C)" },
                  { de: "Glaswolle (60–70 % Altglasanteil)", en: "Glass wool (60–70% recycled glass)" },
                  { de: "EPS-Granulat (schmale Fugen ab 30 mm)", en: "EPS beads (narrow cavities from 30 mm)" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                    <span>{pick(item, locale)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={routePath("materials", locale)}
                  className="inline-flex items-center gap-2 bg-pine px-5 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-moss"
                >
                  {locale === "de" ? "Dämmstoffe vergleichen" : "Compare Materials"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={routePath("about", locale)}
                  className="inline-flex items-center gap-2 border border-pine px-5 py-3.5 text-sm font-medium text-pine transition-colors hover:bg-plaster"
                >
                  {locale === "de" ? "Ausstellung in Ahlten entdecken" : "Visit our Ahlten Showroom"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="bg-plaster py-20 sm:py-28 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="max-w-3xl pb-12">
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-pine">
              {locale === "de"
                ? "Von der ersten Besichtigung bis zur fertigen Dämmung."
                : "From initial inspection to completed insulation."}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-rule">
            {processSteps.map((step, idx) => (
              <Reveal
                key={idx}
                delay={idx * 0.06}
                className="border-b lg:border-b-0 lg:border-r last:lg:border-r-0 border-rule py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="font-mono text-xs text-moss">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium text-pine">
                  {pick(step.title, locale)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pick(step.body, locale)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED TESTIMONIALS & SERVICE REGION */}
      <section className="bg-stone/60 py-20 sm:py-28 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-rule">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-pine">
                {locale === "de"
                  ? "Verifizierte Stimmen aus der Region Hannover."
                  : "Verified feedback from homeowners across Greater Hanover."}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end gap-3">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {locale === "de"
                  ? "Verlässliche Termine, freundliche Monteure und saubere Ausführung — dokumentierte Rückmeldungen unserer Kunden."
                  : "Reliable scheduling, courteous technicians, and spotless workmanship — documented feedback from our clients."}
              </p>
              <Link
                href={routePath("references", locale)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:text-moss"
              >
                {locale === "de" ? "Referenzen & Einsatzgebiet ansehen" : "View references & service area"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-rule pt-8">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="py-6 lg:py-2 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
              >
                <p className="text-sm sm:text-base leading-relaxed text-ink">
                  „{pick(item.quote, locale)}“
                </p>
                <footer className="border-t border-rule pt-4 text-xs">
                  <p className="font-semibold text-pine">
                    {item.author} · {item.location}
                  </p>
                  <p className="text-muted mt-0.5">{pick(item.projectType, locale)}</p>
                  <p className="font-mono text-[11px] text-muted/80 mt-1">{item.year}</p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-rule bg-plaster p-6">
            <div className="flex items-start gap-3">
              <Compass className="h-5 w-5 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-pine">
                  {locale === "de"
                    ? "Einsatzgebiet: Rund 100 km um Hannover"
                    : "Service Area: Approx. 100 km around Hanover"}
                </p>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  {BUSINESS.serviceHubs.join(" · ")}
                </p>
              </div>
            </div>
            <Link
              href={routePath("quote", locale)}
              className="inline-flex items-center gap-2 bg-pine px-5 py-3 text-xs sm:text-sm font-medium text-plaster hover:bg-moss"
            >
              {locale === "de" ? "Verfügbarkeit anfragen" : "Check Availability"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BAND */}
      <section className="bg-pine py-20 sm:py-24 text-plaster">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.08] text-plaster">
                {locale === "de"
                  ? "Lassen Sie Ihr Haus unverbindlich vor Ort prüfen."
                  : "Have your home inspected on site without obligation."}
              </h2>
              <p className="text-sm sm:text-base text-plaster/80 max-w-2xl leading-relaxed">
                {locale === "de"
                  ? "Geschäftsführer Stephan Deike berät Sie persönlich, prüft Hohlräume fachgerecht und erstellt Ihnen ein kostenloses, unverbindliches Angebot."
                  : "Managing Director Stephan Deike advises you personally, inspects your building cavities, and prepares a free, non-binding quote."}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
              <Link
                href={routePath("quote", locale)}
                className="inline-flex items-center gap-2 bg-plaster px-6 py-4 text-sm font-semibold text-pine transition-colors hover:bg-moss-light"
              >
                {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.contact.phoneHref}
                className="inline-flex items-center gap-2 border border-plaster/35 px-6 py-4 text-sm font-medium text-plaster transition-colors hover:border-plaster tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
