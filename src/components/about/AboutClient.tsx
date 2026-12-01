"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { GsapImageReveal } from "@/components/motion/GsapReveal";
import { GoogleReviewsSection } from "@/components/reviews/GoogleReviewsSection";

export function AboutClient() {
  const { t } = useLanguage();

  return (
    <div className="bg-ivory">
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <BlurFade>
                <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Dagal Dachdeckerei — Langjährige Erfahrung seit 1993",
                    en: "Dagal Dachdeckerei — Roofing Craftsmanship Since 1993",
                  })}
                </h1>
              </BlurFade>
            </div>
            <div className="lg:col-span-5">
              <BlurFade delay={0.1}>
                <p className="text-base leading-[1.75] text-charcoal/80">
                  {t({
                    de: "Mit Sitz in Bremen (Woltmershauser Str. 560, 28197 Bremen) steht Dagal Dachdeckerei für Zuverlässigkeit, zügige Schadensbehebung und handwerkliche Sorgfalt auf Steil- und Flachdächern.",
                    en: "Based in Bremen (Woltmershauser Str. 560, 28197 Bremen), Dagal Dachdeckerei stands for reliability, prompt repair response, and disciplined craftsmanship across pitched and flat roofs.",
                  })}
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <GsapImageReveal className="relative aspect-[4/3] w-full bg-ivory-warm">
              <Image
                src="/images/dagal/craft-clay-tiles.jpg"
                alt={t({
                  de: "Gebrannte Tonziegel und präzise Titanzink-Kehlverwahrung",
                  en: "Kiln-fired clay roof tiles and crisp titanium-zinc flashing",
                })}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </GsapImageReveal>
            <GsapImageReveal className="relative aspect-[16/10] w-full bg-ivory-warm">
              <Image
                src="/images/dagal/flat-roof-zinc.jpg"
                alt={t({
                  de: "Abgedichtetes Flachdach mit umlaufender Metall-Attika",
                  en: "Waterproofed flat roof with titanium-zinc parapet coping",
                })}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </GsapImageReveal>
          </div>

          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {t({ de: "Erfahrung seit über drei Jahrzehnten", en: "Over Three Decades on Bremen Rooftops" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Seit 1993 begleiten wir Eigentümer in Bremen bei Dachreparaturen, Sanierungen, Flachdachabdichtungen, Dachdämmungen sowie ergänzenden Trockenbau-, Pflaster- und Zaunarbeiten.",
                  en: "Since 1993 we have supported Bremen property owners with roof repairs, full renewals, flat roof waterproofing, thermal insulation, and complementary drywall, paving, and fencing.",
                })}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-charcoal/12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {t({ de: "Direkt, sauber & verlässlich", en: "Direct, Tidy & Dependable" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Ob akuter Sturmschaden oder langfristig geplante Dachsanierung: Uns sind klare Absprachen, schnelle Reaktionszeiten und ein ordentlich hinterlassenes Grundstück ebenso wichtig wie die technische Dichtheit des Daches.",
                  en: "Whether an urgent storm leak or a planned roof renovation: clear communication, swift turnaround, and a clean jobsite matter just as much to us as watertight craftsmanship.",
                })}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-3.5">
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak transition-colors"
              >
                <span>{t({ de: "Projekt anfragen", en: "Enquire About a Project" })}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 border border-charcoal/25 px-6 py-3.5 text-sm font-medium tabular-nums text-charcoal hover:border-charcoal transition-colors"
              >
                <Phone className="h-4 w-4 text-oak" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GoogleReviewsSection />
    </div>
  );
}
