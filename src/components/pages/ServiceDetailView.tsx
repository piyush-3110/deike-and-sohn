import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info, Phone } from "lucide-react";
import { SERVICES, type InsulationService } from "@/lib/services";
import { MATERIALS } from "@/lib/materials";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/StructuredData";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export function ServiceDetailView({
  service,
  locale,
}: {
  service: InsulationService;
  locale: Locale;
}) {
  const matchedMaterials = MATERIALS.filter((m) =>
    service.materialsUsed.includes(m.id)
  );
  const relatedServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const urlPath = routePath(service.routeKey, locale);

  return (
    <>
      <ServiceJsonLd
        name={pick(service.title, locale)}
        description={pick(service.seoDescription, locale)}
        urlPath={urlPath}
      />
      {service.faqs.length > 0 && (
        <FaqPageJsonLd
          items={service.faqs.map((f) => ({
            question: pick(f.question, locale),
            answer: pick(f.answer, locale),
          }))}
        />
      )}

      {/* Header Band */}
      <section className="bg-plaster py-14 sm:py-20 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
              { label: locale === "de" ? "Leistungen" : "Services", href: routePath("services", locale) },
              { label: pick(service.shortTitle, locale) },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-moss">
                <span className="border border-rule bg-stone px-2.5 py-1">{service.wlgSpec}</span>
                <span className="text-muted">{pick(service.typicalDuration, locale)}</span>
              </div>
              <h1 className="font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
                {pick(service.title, locale)}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                {pick(service.summary, locale)}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={`${routePath("quote", locale)}?service=${service.id}`}
                  className="inline-flex items-center gap-2 bg-pine px-6 py-4 text-sm font-medium text-plaster hover:bg-moss"
                >
                  {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BUSINESS.contact.phoneHref}
                  className="inline-flex items-center gap-2 border border-pine px-5 py-4 text-sm font-medium text-pine hover:bg-stone tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {BUSINESS.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule bg-stone">
                <Image
                  src={service.heroImage}
                  alt={pick(service.heroImageAlt, locale)}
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

      {/* Deep Technical Explanation */}
      <section className="bg-plaster py-16 sm:py-24 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {/* What it is & Who needs it */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
                {locale === "de" ? "Worum geht es bei diesem Verfahren?" : "What is this insulation method?"}
              </h2>
              <p className="text-base leading-relaxed text-ink">{pick(service.whatItIs, locale)}</p>
              <p className="text-base leading-relaxed text-muted">{pick(service.whoNeedsIt, locale)}</p>
            </div>

            {/* Step by step process */}
            <div className="space-y-5 border-t border-rule pt-10">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
                {locale === "de" ? "So läuft die Ausführung ab" : "How the installation works"}
              </h2>
              <ol className="space-y-4">
                {service.howItWorks.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-4 border border-rule bg-stone/40 p-5">
                    <span className="font-mono text-xs text-moss mt-1">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-ink">
                      {pick(step, locale)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Benefits & Suitability */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-rule pt-10">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-pine">
                  {locale === "de" ? "Mögliche Vorteile" : "Potential Advantages"}
                </h2>
                <ul className="space-y-3 text-sm leading-relaxed text-ink">
                  {service.potentialBenefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                      <span>{pick(b, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-pine">
                  {locale === "de" ? "Was die Eignung bestimmt" : "What Affects Suitability"}
                </h2>
                <ul className="space-y-3 text-sm leading-relaxed text-ink">
                  {service.suitabilityFactors.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Info className="h-4 w-4 mt-0.5 shrink-0 text-clinker" aria-hidden="true" />
                      <span>{pick(s, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Service FAQ */}
            {service.faqs.length > 0 && (
              <div className="border-t border-rule pt-10 space-y-6">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
                  {locale === "de" ? "Häufige Fragen zu dieser Leistung" : "Frequently Asked Questions"}
                </h2>
                <FaqAccordion
                  locale={locale}
                  items={service.faqs.map((f, idx) => ({
                    id: `${service.id}-faq-${idx}`,
                    question: f.question,
                    answer: f.answer,
                  }))}
                />
              </div>
            )}
          </div>

          {/* Technical Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-rule bg-stone/70 p-6 space-y-5">
              <h3 className="font-serif text-xl font-medium text-pine">
                {locale === "de" ? "Betroffene Bauteile" : "Applicable Components"}
              </h3>
              <ul className="space-y-2 text-sm text-ink">
                {service.buildingComponents.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                    <span>{pick(c, locale)}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-rule pt-5 space-y-3">
                <h3 className="font-serif text-xl font-medium text-pine">
                  {locale === "de" ? "Eingesetzte Dämmstoffe" : "Materials Used"}
                </h3>
                <ul className="space-y-2 text-sm">
                  {matchedMaterials.map((m) => (
                    <li key={m.id} className="border border-rule bg-plaster p-3">
                      <p className="font-semibold text-pine">{pick(m.name, locale)}</p>
                      <p className="text-xs text-muted mt-0.5">{pick(m.minCavity, locale)}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href={routePath("materials", locale)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-moss hover:text-pine"
                >
                  {locale === "de" ? "Alle Dämmstoffe im Vergleich" : "Compare all materials"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="border border-pine bg-pine text-plaster p-6 space-y-4">
              <h3 className="font-serif text-xl font-medium">
                {locale === "de" ? "Vor Ihrem Vor-Ort-Termin" : "Before Your Assessment"}
              </h3>
              <p className="text-sm leading-relaxed text-plaster/85">
                {pick(service.beforeYouInquire, locale)}
              </p>
              <Link
                href={`${routePath("quote", locale)}?service=${service.id}`}
                className="inline-flex w-full items-center justify-center gap-2 bg-plaster px-5 py-3.5 text-sm font-semibold text-pine hover:bg-moss-light"
              >
                {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-stone/50 py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-pine mb-6">
            {locale === "de" ? "Weitere Dämmverfahren" : "Related Services"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                href={routePath(rel.routeKey, locale)}
                className="group border border-rule bg-plaster p-6 transition-colors hover:border-pine"
              >
                <span className="font-mono text-xs text-moss">{rel.wlgSpec}</span>
                <h3 className="mt-2 font-serif text-xl font-medium text-pine group-hover:text-moss">
                  {pick(rel.shortTitle, locale)}
                </h3>
                <p className="mt-2 text-sm text-muted line-clamp-3">
                  {pick(rel.summary, locale)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
