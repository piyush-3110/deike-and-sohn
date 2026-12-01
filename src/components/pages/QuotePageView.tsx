import React from "react";
import { Phone, MapPin, ShieldCheck, Check } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { QuoteWizard } from "@/components/forms/QuoteWizard";

export function QuotePageView({
  locale,
  initialService,
}: {
  locale: Locale;
  initialService?: string;
}) {
  return (
    <section className="bg-plaster py-14 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Breadcrumbs
          items={[
            { label: locale === "de" ? "Startseite" : "Home", href: routePath("home", locale) },
            { label: locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote" },
          ]}
        />

        <div className="max-w-3xl space-y-4 pb-10">
          <h1 className="font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-pine">
            {locale === "de"
              ? "Kostenloses & unverbindliches Angebot anfordern."
              : "Request your free, non-binding insulation quote."}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-muted">
            {locale === "de"
              ? "In drei kurzen Schritten zu Ihrer individuellen Einschätzung. Optional können Sie direkt Fotos von Fassade oder Dachboden mitsenden."
              : "Three concise steps toward your tailored assessment. Optionally attach photos of your facade or attic."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <QuoteWizard locale={locale} initialService={initialService} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-rule bg-stone/60 p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-pine">
                <ShieldCheck className="h-5 w-5 text-moss" aria-hidden="true" />
                <h2 className="font-serif text-xl font-medium">
                  {locale === "de" ? "Ihr Vorteil bei DEIKE & SOHN" : "What you can expect"}
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-ink">
                {[
                  {
                    de: "Kostenloser, unverbindlicher Vor-Ort-Termin durch Stephan Deike",
                    en: "Free, non-binding on-site inspection by Stephan Deike",
                  },
                  {
                    de: "Endoskopische Hohlraumprüfung bei zweischaligem Mauerwerk",
                    en: "Endoscopic cavity check for two-leaf masonry",
                  },
                  {
                    de: "Materialneutrale Beratung (Zellulose, Mineralwolle, EPS)",
                    en: "Material-neutral advice (cellulose, mineral wool, EPS)",
                  },
                  {
                    de: "Saubere Ausführung in der Regel innerhalb von 1–2 Tagen",
                    en: "Clean installation typically completed in 1–2 days",
                  },
                ].map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                    <span>{pick(pt, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-white p-6 space-y-3 text-sm">
              <p className="font-serif text-lg font-medium text-pine">
                {locale === "de" ? "Lieber direkt sprechen?" : "Prefer to speak directly?"}
              </p>
              <a
                href={BUSINESS.contact.phoneHref}
                className="flex items-center gap-2 font-semibold text-moss hover:text-pine tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.contact.phoneDisplay}
              </a>
              <div className="flex items-start gap-2 text-xs text-muted pt-1">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <span>{BUSINESS.address.full}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
