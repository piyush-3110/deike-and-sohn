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
                    de: "Handwerkliche Präzision für Fliesen & Naturstein in Bremen",
                    en: "Master Craftsmanship for Tile & Natural Stone in Bremen",
                  })}
                </h1>
              </BlurFade>
            </div>
            <div className="lg:col-span-5">
              <BlurFade delay={0.1}>
                <p className="text-base leading-[1.75] text-charcoal/80">
                  {t({
                    de: "Der Klevis Shehu Fliesenfachbetrieb mit Sitz in Bremen-Burglesum (Swinemünder Str. 6a) steht für akkurate Fliesen-, Platten- und Mosaiklegung, ehrliche Beratung und verlässliche Ausführung.",
                    en: "Based in Bremen-Burglesum (Swinemünder Str. 6a), Klevis Shehu Fliesenfachbetrieb stands for accurate tile, slab, and mosaic installation, honest consultation, and dependable execution.",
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
                src="/images/klevis/craft-stone-detail.jpg"
                alt={t({
                  de: "Präzise verlegte Naturstein- und Travertinfliesen",
                  en: "Precision-laid natural travertine and basalt tiles",
                })}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </GsapImageReveal>
            <GsapImageReveal className="relative aspect-[16/10] w-full bg-ivory-warm">
              <Image
                src="/images/klevis/living-porcelain-floor.jpg"
                alt={t({
                  de: "Großformatige Feinsteinzeugfliesen im Wohn- und Küchenbereich",
                  en: "Large-format porcelain tiles in a modern living and kitchen space",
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
                {t({ de: "Direkter Ansprechpartner vor Ort", en: "Your Direct Contact on Site" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Von der ersten Begehung über die Auswahl geeigneter Verlegesysteme bis zur fertigen Fuge steht Ihnen Klevis Shehu persönlich zur Seite. So bleiben Absprachen klar und jedes Detail am Bau wird sorgfältig umgesetzt.",
                  en: "From the initial site walkthrough and adhesive specification right through to the final grout line, Klevis Shehu is your direct personal contact — keeping communication clear and execution consistent.",
                })}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-charcoal/12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {t({ de: "Ganzheitlicher Blick auf den Untergrund", en: "A Complete View of the Substrate" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Gute Fliesenarbeit beginnt weit vor der ersten Fliese: Wir betrachten Estrich, Ebenheit, Abdichtung im Feuchtraum und Fußbodenheizung als ein zusammenhängendes System für dauerhafte Qualität.",
                  en: "Lasting tilework starts well before the first slab is set: we treat screed, flatness, wet-room waterproofing, and underfloor heating as one unified architectural system.",
                })}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-3.5">
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
              >
                <span>{t({ de: "Projekt anfragen", en: "Enquire About a Project" })}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 border border-charcoal/25 px-6 py-3.5 text-sm font-medium tabular-nums text-charcoal hover:border-charcoal transition-colors"
              >
                <Phone className="h-4 w-4 text-oak-dark" />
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
