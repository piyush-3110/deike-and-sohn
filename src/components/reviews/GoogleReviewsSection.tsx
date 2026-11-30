"use client";

import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";

export function GoogleReviewsSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="py-20 sm:py-28 bg-white border-y border-charcoal/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Verified Aggregate Rating */}
          <div className="lg:col-span-5 space-y-6">
            <BlurFade>
              <div className="inline-flex items-center gap-1.5" aria-label="5,0 von 5 Sternen">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-oak text-oak"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="font-serif text-6xl sm:text-7xl font-normal tabular-nums text-charcoal leading-none">
                  {BUSINESS.googleRating}
                </span>
                <div className="text-sm text-charcoal/75">
                  <p className="font-medium text-charcoal">
                    {t({
                      de: `aus ${BUSINESS.googleReviewCount} Google-Bewertungen`,
                      en: `from ${BUSINESS.googleReviewCount} Google reviews`,
                    })}
                  </p>
                  <p className="text-xs text-sage mt-0.5">
                    {t({
                      de: "Öffentliches Google-Unternehmensprofil",
                      en: "Public Google Business Profile",
                    })}
                  </p>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right: Editorial Statement & Official Google Links */}
          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-charcoal/12 lg:pl-12">
            <BlurFade delay={0.08}>
              <h2
                id="google-reviews-heading"
                className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal"
              >
                {t({
                  de: "Kundenzufriedenheit, die für sich spricht.",
                  en: "Client trust reflected in every review.",
                })}
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-charcoal/80 max-w-[58ch]">
                {t({
                  de: "Alle Rezensionen unserer Kundinnen und Kunden in Bremen sind direkt und unverändert auf unserem offiziellen Google-Profil einsehbar. Wir verzichten bewusst auf kopierte oder selbst geschriebene Zitate — überzeugen Sie sich direkt auf Google.",
                  en: "Every review from our clients in Bremen is publicly visible directly on our official Google Business Profile. We intentionally avoid fabricated or copied quotes — read verified customer feedback directly on Google.",
                })}
              </p>
            </BlurFade>

            <BlurFade delay={0.14}>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
                >
                  <span>
                    {t({
                      de: "Bewertungen auf Google ansehen",
                      en: "View Reviews on Google",
                    })}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.googleWriteReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-charcoal/30 px-6 py-3.5 text-sm font-medium text-charcoal hover:border-charcoal hover:bg-ivory transition-colors"
                >
                  <span>
                    {t({
                      de: "Bewerten Sie uns auf Google",
                      en: "Leave us a Google review",
                    })}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-xs text-charcoal/55">
                {t({
                  de: "Hinweis: Die Bewertungszahl entspricht dem öffentlich sichtbaren Stand auf Google zum Zeitpunkt der Erstellung und wird nicht automatisch synchronisiert.",
                  en: "Note: The rating reflects the publicly visible Google Business Profile summary at creation time and is not automatically synced.",
                })}
              </p>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
