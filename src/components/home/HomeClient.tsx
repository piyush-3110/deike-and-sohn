"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, Phone, Star } from "lucide-react";
import { BUSINESS, GALLERY_ITEMS, SERVICES } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { Marquee } from "@/components/motion/Marquee";
import { GsapImageReveal } from "@/components/motion/GsapReveal";
import { GoogleReviewsSection } from "@/components/reviews/GoogleReviewsSection";
import { cn } from "@/lib/utils";

const STRENGTHS = [
  {
    title: { de: "Präzises Fugenbild & saubere Kanten", en: "Precision Grouting & Crisp Edges" },
    body: {
      de: "Ob Großformatfliese, Naturstein oder Mosaik — wir legen Wert auf ruhige Linienführung, exakte Schnitte und fachgerechte Abdichtung.",
      en: "Whether large-format porcelain, natural stone, or mosaic — we focus on calm joint symmetry, exact cuts, and dependable waterproofing.",
    },
  },
  {
    title: { de: "Persönliche Beratung vor Ort", en: "Personal On-Site Consultation" },
    body: {
      de: "Klevis Shehu bespricht Ihr Vorhaben direkt mit Ihnen in Bremen, prüft den Untergrund und empfiehlt die technisch passende Lösung.",
      en: "Klevis Shehu reviews your project directly with you in Bremen, inspects the substrate, and recommends the right technical solution.",
    },
  },
  {
    title: { de: "Untergrund & Belag aus einer Hand", en: "Subfloor & Tile from One Specialist" },
    body: {
      de: "Von Estricharbeiten und Fußbodenheizungs-Vorbereitung über die Verlegung bis zu sauberen Silikonfugen greift jeder Arbeitsschritt sauber ineinander.",
      en: "From screed preparation and underfloor heating readiness to precision tiling and silicone sealing, every stage fits seamlessly.",
    },
  },
  {
    title: { de: "5,0 Sterne bei 25 Google-Bewertungen", en: "Rated 5.0 Stars Across 25 Google Reviews" },
    body: {
      de: "Verlässliche Terminabsprachen, eine ordentliche Baustelle und transparente Angebote spiegeln sich in der konstant positiven Resonanz unserer Kunden wider.",
      en: "Dependable scheduling, tidy jobsites, and transparent quotations are reflected in our consistently positive client feedback on Google.",
    },
  },
];

const PROPOSED_PROCESS = [
  {
    step: "01",
    title: { de: "Projektanfrage", en: "Project Enquiry" },
    body: {
      de: "Rufen Sie direkt an oder senden Sie die Eckdaten Ihres Vorhabens über unser Anfrageformular.",
      en: "Call directly or send your project details through our structured quotation form.",
    },
  },
  {
    step: "02",
    title: { de: "Vor-Ort-Besichtigung & Aufmaß", en: "On-Site Inspection & Measuring" },
    body: {
      de: "Wir begutachten den Untergrund, besprechen Fliesenformate sowie Abdichtungsdetails und nehmen exakt Maß.",
      en: "We inspect the substrate, discuss tile formats and waterproofing requirements, and take exact measurements.",
    },
  },
  {
    step: "03",
    title: { de: "Nachvollziehbares Angebot", en: "Clear Quotation" },
    body: {
      de: "Sie erhalten ein transparentes Angebot passend zu Ihren Räumen, Materialien und Ihrem Zeitplan.",
      en: "You receive a transparent quotation tailored to your rooms, materials, and schedule.",
    },
  },
  {
    step: "04",
    title: { de: "Fachgerechte Ausführung", en: "Precision Execution" },
    body: {
      de: "Saubere Verlegung, akkurate Verfugung und ordentliche Übergabe Ihres fertigen Raumes.",
      en: "Clean installation, accurate grouting, and a spotless handover of your completed interior.",
    },
  },
];

const HOME_FAQS = [
  {
    q: {
      de: "Welche Leistungen übernimmt der Klevis Shehu Fliesenfachbetrieb?",
      en: "Which services does Klevis Shehu Fliesenfachbetrieb offer?",
    },
    a: {
      de: "Wir führen Fliesen-, Platten- und Mosaikarbeiten, Badsanierungen, Natursteinarbeiten, Bodenarbeiten, Estricharbeiten, Fugenarbeiten sowie Verlegungen auf Fußbodenheizungen in Bremen und Umgebung aus.",
      en: "We carry out wall and floor tiling, bathroom renovations, natural stone installations, floor works, screed preparation, grouting, and tiling over underfloor heating in Bremen and surrounding areas.",
    },
  },
  {
    q: {
      de: "Wie vereinbare ich eine Besichtigung oder ein Angebot in Bremen?",
      en: "How do I arrange a site visit or quotation in Bremen?",
    },
    a: {
      de: "Am schnellsten erreichen Sie uns telefonisch unter +49 176 64850008 oder jederzeit über unser strukturiertes Angebotsformular auf dieser Website.",
      en: "The fastest way is calling +49 176 64850008 directly or submitting your project details anytime via our structured quotation form.",
    },
  },
  {
    q: {
      de: "Arbeiten Sie sowohl für private Haushalte als auch für gewerbliche Objekte?",
      en: "Do you work for both private homeowners and commercial properties?",
    },
    a: {
      de: "Ja — wir begleiten private Bad- und Wohnraumprojekte ebenso wie gewerbliche Flächen nach individueller Absprache.",
      en: "Yes — we execute private bathroom and residential projects as well as commercial interiors by arrangement.",
    },
  },
];

export function HomeClient() {
  const { t, locale } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* 1. ARCHITECTURAL HERO */}
      <section className="relative bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-10 sm:pb-14">
            <div className="lg:col-span-7">
              <BlurFade duration={0.65}>
                <h1 className="font-serif text-[clamp(2.75rem,5.4vw,5.15rem)] font-normal leading-[1.03] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Fliesen & Naturstein in höchster Präzision.",
                    en: "Tile & natural stone laid with architectural precision.",
                  })}
                </h1>
              </BlurFade>
            </div>

            <div className="lg:col-span-5 lg:pb-2 space-y-6">
              <BlurFade delay={0.12}>
                <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-charcoal/80 max-w-[54ch]">
                  {t({
                    de: "Ihr Fliesenfachbetrieb in Bremen-Burglesum für Großformatfliesen, moderne Bäder, Naturstein, Estrich und makellose Fugen — persönlich betreut von Klevis Shehu.",
                    en: "Your specialist tile contractor in Bremen-Burglesum for large-format porcelain, modern bathrooms, natural stone, screed, and flawless grouting — personally led by Klevis Shehu.",
                  })}
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/angebot"
                    className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-ivory transition-colors hover:bg-oak-dark"
                  >
                    <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 border border-charcoal/30 bg-transparent px-6 py-3.5 text-sm font-medium tabular-nums tracking-[0.02em] text-charcoal transition-colors hover:border-charcoal hover:bg-ivory-warm"
                  >
                    <Phone className="h-4 w-4 text-oak-dark" aria-hidden="true" />
                    <span>{BUSINESS.phoneShort}</span>
                  </a>
                </div>
              </BlurFade>
            </div>
          </div>

          {/* Large Architectural Hero Image */}
          <GsapImageReveal parallax className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-ivory-warm">
            <Image
              src="/images/klevis/hero-tile-architecture.jpg"
              alt={t({
                de: "Architektonisches Bad mit großformatigen Travertin- und Basaltfliesen — Klevis Shehu Fliesenfachbetrieb Bremen",
                en: "Architectural spa bathroom with large-format travertine and basalt tiles — Klevis Shehu Bremen",
              })}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 95vw"
              className="object-cover"
            />
          </GsapImageReveal>

          {/* Architectural Meta Bar with Verified Google Rating */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/12 pt-4 text-xs text-charcoal/70">
            <span>
              {BUSINESS.name} · {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </span>
            <a
              href={BUSINESS.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-charcoal hover:text-oak-dark transition-colors"
            >
              <Star className="h-3.5 w-3.5 fill-oak text-oak" aria-hidden="true" />
              <span className="tabular-nums">
                {BUSINESS.googleRating} / 5 ({BUSINESS.googleReviewCount}{" "}
                {locale === "de" ? "Google-Bewertungen" : "Google reviews"})
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. RESTRAINED SERVICE MARQUEE */}
      <div className="border-y border-charcoal/12 bg-ivory-warm py-4">
        <Marquee>
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/leistungen/${service.slug}`}
              className="inline-flex items-center gap-6 font-serif text-xl sm:text-2xl text-charcoal/80 hover:text-oak-dark transition-colors"
            >
              <span>{t(service.name)}</span>
              <span className="h-1 w-1 rounded-full bg-oak" aria-hidden="true" />
            </Link>
          ))}
        </Marquee>
      </div>

      {/* 3. CRAFTSMANSHIP & PRECISION SECTION */}
      <section className="py-20 sm:py-28 lg:py-36 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <GsapImageReveal parallax className="relative aspect-[4/3] w-full bg-ivory-warm">
                <Image
                  src="/images/klevis/craft-stone-detail.jpg"
                  alt={t({
                    de: "Detailaufnahme präzise geschnittener Travertin- und Basaltfliesen mit feinem Fugenbild",
                    en: "Close-up of precision-cut travertine and basalt tiles with hairline grout joints",
                  })}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </GsapImageReveal>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-7">
              <BlurFade>
                <div className="inline-flex items-baseline gap-3 border-b border-oak pb-3">
                  <span className="font-serif text-5xl sm:text-6xl font-normal tabular-nums text-charcoal">
                    {BUSINESS.googleRating}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/70">
                    {t({
                      de: `Sterne aus ${BUSINESS.googleReviewCount} Google-Bewertungen`,
                      en: `Stars across ${BUSINESS.googleReviewCount} Google Reviews`,
                    })}
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.08}>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                  {t({
                    de: "Saubere Ausführung, ehrliche Beratung und Handwerk, das Bestand hat.",
                    en: "Clean workmanship, honest advice, and tile craft built to endure.",
                  })}
                </h2>
              </BlurFade>

              <BlurFade delay={0.14}>
                <p className="text-base leading-[1.75] text-charcoal/80 max-w-[60ch]">
                  {t({
                    de: "Als spezialisierter Fliesen-, Platten- und Mosaikleger in Bremen-Burglesum verbinden wir technisches Fundament — von Estrich und Abdichtung bis zur Fußbodenheizung — mit einem ruhigen, maßgenauen Fugenbild in Bad, Küche und Wohnraum.",
                    en: "As a dedicated tile, slab, and mosaic specialist in Bremen-Burglesum, we unite structural precision — from screed and waterproofing to underfloor heating — with calm, exact joint geometry in bathrooms, kitchens, and living spaces.",
                  })}
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="pt-2">
                  <Link
                    href="/ueber-uns"
                    className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak-dark hover:border-oak-dark transition-colors"
                  >
                    <span>{t({ de: "Mehr über unseren Fachbetrieb", en: "More about our specialist workshop" })}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES EDITORIAL DIRECTORY */}
      <section className="py-20 sm:py-28 bg-white border-y border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 sm:pb-16 border-b border-charcoal/15">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Unsere Leistungen in Bremen",
                  en: "Our Specialist Services in Bremen",
                })}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end lg:items-end gap-4">
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 max-w-[44ch] lg:text-right">
                {t({
                  de: "Alle Gewerke rund um Fliesen, Naturstein, Badabdichtung, Estrich und Fugen aus einer erfahrenen Hand.",
                  en: "Every discipline around ceramic tile, natural stone, wet-room waterproofing, screed, and grouting from one experienced hand.",
                })}
              </p>
            </div>
          </div>

          <div className="divide-y divide-charcoal/12">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/leistungen/${service.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 sm:py-7 items-center transition-colors hover:bg-ivory/60 -mx-4 px-4"
              >
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-charcoal group-hover:text-oak-dark transition-colors">
                    {t(service.name)}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-[0.95rem] leading-relaxed text-charcoal/75">
                    {t(service.shortDescription)}
                  </p>
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 text-charcoal transition-all group-hover:border-oak-dark group-hover:bg-charcoal group-hover:text-ivory">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-6 flex justify-start">
            <Link
              href="/leistungen"
              className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
            >
              <span>{t({ de: "Alle Leistungen im Detail", en: "View All Services in Detail" })}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL MATERIAL GALLERY */}
      <section className="py-20 sm:py-28 lg:py-32 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Materialwelten & Gestaltungsbeispiele",
                  en: "Material Studies & Design Inspiration",
                })}
              </h2>
              <p className="mt-3 text-base text-charcoal/75 max-w-[58ch]">
                {t({
                  de: "Eindrücke typischer Einsatzbereiche in Bad, Küche und Wohnraum. Originale Projektfotos von Klevis Shehu werden nach Freigabe direkt hier ergänzt.",
                  en: "Architectural previews across bathrooms, kitchens, and living areas. Owner-supplied project photography will be published here upon approval.",
                })}
              </p>
            </div>
            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak-dark hover:border-oak-dark transition-colors self-start md:self-auto"
            >
              <span>{t({ de: "Galerie ansehen", en: "Explore Gallery" })}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {GALLERY_ITEMS.map((project, idx) => {
              const colSpan =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                      ? "md:col-span-5"
                      : "md:col-span-7";
              return (
                <figure key={project.id} className={`${colSpan} group`}>
                  <Link href="/galerie" className="block">
                    <GsapImageReveal className="relative aspect-[16/10] lg:aspect-auto lg:h-[400px] w-full bg-ivory-warm">
                      <Image
                        src={project.src}
                        alt={t(project.title)}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </GsapImageReveal>
                    <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-charcoal/12 pt-3">
                      <div>
                        <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-oak-dark transition-colors">
                          {t(project.title)}
                        </span>
                        <p className="mt-0.5 text-xs text-charcoal/65">
                          {t(project.caption)}
                        </p>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-oak-dark shrink-0">
                        {t(project.categoryLabel)}
                      </span>
                    </figcaption>
                  </Link>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS SECTION */}
      <GoogleReviewsSection />

      {/* 7. WHY KLEVIS SHEHU & PROPOSED WORKFLOW */}
      <section className="py-20 sm:py-28 bg-ivory-warm border-b border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-6 space-y-10">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Warum Bauherren in Bremen Klevis Shehu wählen",
                  en: "Why Clients in Bremen Choose Klevis Shehu",
                })}
              </h2>
              <div className="divide-y divide-charcoal/14 border-t border-charcoal/14">
                {STRENGTHS.map((item) => (
                  <div key={item.title.de} className="py-6">
                    <h3 className="font-serif text-2xl font-normal text-charcoal">
                      {t(item.title)}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-charcoal/75 max-w-[56ch]">
                      {t(item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-8 sm:p-10 lg:p-12 border border-charcoal/10">
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.12] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Ihr Weg zum fertigen Fliesenprojekt",
                  en: "From Enquiry to Completed Stonework",
                })}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-charcoal/65 border-l-2 border-oak pl-3.5">
                {t({
                  de: "Beispielhafter Ablauf zur Orientierung — Details und Termine stimmen wir stets persönlich mit Ihnen ab.",
                  en: "Illustrative workflow for orientation — exact steps and timelines are always agreed personally with you.",
                })}
              </p>

              <ol className="mt-8 space-y-6">
                {PROPOSED_PROCESS.map((item) => (
                  <li
                    key={item.step}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 pb-6 border-b border-charcoal/10 last:border-b-0 last:pb-0"
                  >
                    <span className="font-serif text-2xl tabular-nums text-oak-dark">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-charcoal">
                        {t(item.title)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                        {t(item.body)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal text-charcoal mb-8">
            {t({ de: "Häufige Fragen", en: "Frequently Asked Questions" })}
          </h2>
          <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q.de}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-charcoal">
                      {t(faq.q)}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 text-oak-dark shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-charcoal/80">
                      {t(faq.a)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. ARCHITECTURAL CONVERSION CTA */}
      <section className="surface-architectural py-20 sm:py-28 text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ivory">
                {t({
                  de: "Planen Sie ein Fliesen- oder Badprojekt in Bremen?",
                  en: "Planning a tile or bathroom project in Bremen?",
                })}
              </h2>
              <p className="text-base sm:text-lg text-ivory/75 max-w-[58ch] leading-relaxed">
                {t({
                  de: "Schildern Sie uns Ihr Vorhaben online oder rufen Sie Klevis Shehu direkt für eine persönliche Beratung an.",
                  en: "Share your project details online or call Klevis Shehu directly for personal advice.",
                })}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <Link
                href="/angebot"
                className="inline-flex items-center justify-center gap-2 bg-oak px-7 py-4 text-sm font-medium tracking-[0.03em] text-white hover:bg-ivory hover:text-charcoal-deep transition-colors w-full sm:w-auto lg:w-full"
              >
                <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-ivory/30 px-7 py-4 text-sm font-medium tabular-nums text-ivory hover:border-oak hover:text-oak transition-colors w-full sm:w-auto lg:w-full"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "de" ? "Anrufen: " : "Call: "}
                  {BUSINESS.phoneShort}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
