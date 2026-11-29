"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { GsapImageReveal } from "@/components/motion/GsapReveal";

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
                    de: "Über 35 Jahre Leidenschaft für schöne Böden in Bremen",
                    en: "Over 35 Years of Passion for Fine Floors in Bremen",
                  })}
                </h1>
              </BlurFade>
            </div>
            <div className="lg:col-span-5">
              <BlurFade delay={0.1}>
                <p className="text-base leading-[1.75] text-charcoal/80">
                  {t({
                    de: "Bloch Bodenbeläge & Parkett steht unter der Leitung von Inhaber Frank Bloch für persönliche Beratung, präzises Bodenlegerhandwerk und verlässliche Ausführung im privaten wie gewerblichen Bereich.",
                    en: "Led by owner Frank Bloch, Bloch Bodenbeläge & Parkett stands for personal consultation, precise flooring craftsmanship, and dependable execution across private and commercial interiors.",
                  })}
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Narrative + Authentic Photography */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <GsapImageReveal className="relative aspect-[4/3] w-full bg-ivory-warm">
              <Image
                src="/images/craft-oak-detail.jpg"
                alt={t({
                  de: "Handwerkliche Verarbeitung von Naturholz-Dielen",
                  en: "Craftsmanship detail of natural wood plank flooring",
                })}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </GsapImageReveal>
            <GsapImageReveal className="relative aspect-[16/10] w-full bg-ivory-warm">
              <Image
                src="/images/projects/arztpraxis-1.jpg"
                alt={t({
                  de: "Referenzprojekt Arztpraxis von Bloch Bodenbeläge & Parkett",
                  en: "Medical practice reference project by Bloch Bodenbeläge & Parkett",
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
                {t({ de: "Persönliche Beratung", en: "Personal Consultation" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Nutzen Sie unsere über 35-jährige Erfahrung und lassen Sie sich persönlich beraten. Jeder Raum hat eigene Anforderungen an Belastbarkeit, Akustik, Untergrund und Pflege — im kostenlosen Erstgespräch finden wir gemeinsam den Bodenbelag, der dauerhaft zu Ihrem Projekt passt.",
                  en: "Draw on over 35 years of hands-on experience through personal consultation. Every space places different demands on durability, acoustics, subfloor structure, and care — in an initial conversation we identify the flooring that genuinely fits your project.",
                })}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-charcoal/12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {t({
                  de: "Exzellenz und Professionalität",
                  en: "Excellence and Professionalism",
                })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Ob privates Wohnzimmer, Badezimmer, Arztpraxis oder Großprojekt wie der Flughafen Bremen: Wir verbinden hochqualitative Materialien mit handwerklicher Sorgfalt und schrecken auch vor anspruchsvollen Untergründen oder verwinkelten Grundrissen nicht zurück.",
                  en: "Whether a private living room, bathroom, medical practice, or a major venue such as Bremen Airport: we unite high-quality materials with meticulous workmanship and welcome demanding substrates and complex floorplans.",
                })}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-charcoal/12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {t({ de: "Zufriedenheit im Mittelpunkt", en: "Dedicated to Your Satisfaction" })}
              </h2>
              <p className="text-base leading-[1.75] text-charcoal/80">
                {t({
                  de: "Stellen Sie uns auf die Probe: Faire Preise, klare Absprachen und ein kompetentes Team sorgen dafür, dass Sie langfristig Freude an Ihrem neuen Boden haben.",
                  en: "Put our craftsmanship to the test: fair pricing, clear communication, and a skilled team ensure lasting satisfaction with your finished floor.",
                })}
              </p>
            </div>

            <div className="pt-6 flex flex-wrap gap-3.5">
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
              >
                <span>{t({ de: "Beratungsgespräch anfragen", en: "Request a Consultation" })}</span>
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
    </div>
  );
}
