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
import { ExplodedRoofSection } from "@/components/roof3d/ExplodedRoofSection";
import { GoogleReviewsSection } from "@/components/reviews/GoogleReviewsSection";
import { cn } from "@/lib/utils";

const STRENGTHS = [
  {
    title: { de: "Langjährige Erfahrung seit 1993", en: "Proven Experience Since 1993" },
    body: {
      de: "Über drei Jahrzehnte handwerkliche Praxis auf Bremer Dächern — vom klassischen Steildach bis zur anspruchsvollen Flachdachabdichtung.",
      en: "Over three decades of hands-on practice across Bremen rooftops — from pitched clay-tile roofs to durable flat-roof waterproofing.",
    },
  },
  {
    title: { de: "Schnelle Hilfe bei Dach- & Sturmschäden", en: "Prompt Response for Storm & Roof Damage" },
    body: {
      de: "Bei Undichtigkeiten und Unwetterschäden zählt zügiges, fachmännisches Handeln. Direkter Kontakt ohne Umwege unter +49 172 5140162.",
      en: "When leaks or storm damage occur, swift specialist intervention protects your building. Direct contact without detours on +49 172 5140162.",
    },
  },
  {
    title: { de: "Saubere Ausführung & Termintreue", en: "Clean Craftsmanship & Reliability" },
    body: {
      de: "Akkurate Detailarbeit an First, Kehlen, Gauben und Rinnen sowie eine ordentliche Baustellenübergabe.",
      en: "Disciplined detailing at ridges, valleys, dormers, and gutters alongside a tidy, dependable handover.",
    },
  },
  {
    title: { de: "5,0 Sterne aus 55 Google-Bewertungen", en: "Rated 5.0 Stars Across 55 Google Reviews" },
    body: {
      de: "Hohe Arbeitsqualität, zügige Ausführung und ein freundliches, kompetentes Team spiegeln sich in 55 öffentlichen Bewertungen wider.",
      en: "High workmanship standards, responsive execution, and a knowledgeable team are reflected across 55 public Google reviews.",
    },
  },
];

const PROPOSED_PROCESS = [
  {
    step: "01",
    title: { de: "Direkte Kontaktaufnahme", en: "Direct Enquiry" },
    body: {
      de: "Schildern Sie uns Ihr Dachprojekt oder einen Schaden telefonisch oder über unser strukturiertes Anfrageformular.",
      en: "Share your roofing project or repair need by phone or via our structured quotation form.",
    },
  },
  {
    step: "02",
    title: { de: "Dachbegehung & Bestandsaufnahme", en: "Roof Inspection & Assessment" },
    body: {
      de: "Wir prüfen Eindeckung, Unterkonstruktion, Abdichtung und Anschlüsse direkt vor Ort in Bremen.",
      en: "We inspect roof tiles, timber framing, membranes, and flashings directly on site in Bremen.",
    },
  },
  {
    step: "03",
    title: { de: "Klares Angebot", en: "Transparent Quotation" },
    body: {
      de: "Sie erhalten ein nachvollziehbares Angebot passend zum tatsächlichen Bedarf — ob gezielte Reparatur oder Sanierung.",
      en: "You receive a clear quotation matched to your actual need — whether focused repair or full renewal.",
    },
  },
  {
    step: "04",
    title: { de: "Fachgerechte Umsetzung", en: "Precision Execution" },
    body: {
      de: "Wetterfeste, normgerechte Ausführung und saubere Übergabe Ihres geschützten Daches.",
      en: "Weatherproof, standards-compliant execution and a spotless handover of your protected roof.",
    },
  },
];

const HOME_FAQS = [
  {
    q: {
      de: "Welche Leistungen bietet Dagal Dachdeckerei in Bremen an?",
      en: "Which services does Dagal Dachdeckerei provide in Bremen?",
    },
    a: {
      de: "Wir führen Steildacheindeckungen, Dachreparaturen und Sturmschadenbeseitigung, Flachdachabdichtungen, Dachdämmung, Trockenbau & Dachausbau sowie Pflaster- und Zaunarbeiten aus.",
      en: "We provide pitched roofing, roof repairs and storm damage resolution, flat roof waterproofing, roof insulation, drywall & attic conversions, as well as paving and fencing works.",
    },
  },
  {
    q: {
      de: "Wie schnell kann bei einem akuten Dachschaden geholfen werden?",
      en: "How quickly can you assist with an urgent roof leak or storm damage?",
    },
    a: {
      de: "Rufen Sie uns bei akuten Schäden bitte direkt unter +49 172 5140162 an, damit wir eine schnelle Besichtigung und Sicherung in Bremen abstimmen können.",
      en: "For urgent leaks or storm damage, please call +49 172 5140162 directly so we can arrange a prompt inspection and protection in Bremen.",
    },
  },
  {
    q: {
      de: "Bieten Sie sowohl kleinere Reparaturen als auch komplette Dachsanierungen an?",
      en: "Do you take on both smaller roof repairs and full roof renovations?",
    },
    a: {
      de: "Ja — wir beheben sowohl einzelne undichte Stellen und beschädigte Ziegel als auch umfassende Sanierungen inklusive Dämmung und Trockenbau.",
      en: "Yes — we resolve localized leaks and damaged tiles as well as complete roof renewals including insulation and drywall.",
    },
  },
];

export function HomeClient() {
  const { t, locale } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* 1. IMMERSIVE ARCHITECTURAL HERO */}
      <section className="relative bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-10 sm:pb-14">
            <div className="lg:col-span-7">
              <BlurFade duration={0.65}>
                <h1 className="font-serif text-[clamp(2.8rem,5.6vw,5.3rem)] font-normal leading-[1.02] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Dächer, die Generationen schützen.",
                    en: "Roofs built to shelter generations.",
                  })}
                </h1>
              </BlurFade>
            </div>

            <div className="lg:col-span-5 lg:pb-2 space-y-6">
              <BlurFade delay={0.12}>
                <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-charcoal/80 max-w-[54ch]">
                  {t({
                    de: "Dagal Dachdeckerei in Bremen — langjährige Erfahrung seit 1993. Fachgerechte Steil- und Flachdächer, schnelle Dachreparaturen, Dämmung und Trockenbau aus einer verlässlichen Hand.",
                    en: "Dagal Dachdeckerei in Bremen — trusted craftsmanship since 1993. Pitched and flat roofs, prompt roof repairs, thermal insulation, and drywall from one dependable partner.",
                  })}
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/angebot"
                    className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-ivory transition-colors hover:bg-oak"
                  >
                    <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 border border-charcoal/30 bg-transparent px-6 py-3.5 text-sm font-medium tabular-nums tracking-[0.02em] text-charcoal transition-colors hover:border-charcoal hover:bg-ivory-warm"
                  >
                    <Phone className="h-4 w-4 text-oak" aria-hidden="true" />
                    <span>{BUSINESS.phoneShort}</span>
                  </a>
                </div>
              </BlurFade>
            </div>
          </div>

          <GsapImageReveal parallax className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-ivory-warm">
            <Image
              src="/images/dagal/hero-roof-architecture.jpg"
              alt={t({
                de: "Norddeutsches Steildach mit anthrazitfarbenen Dachziegeln und Titanzink-Gauben — Dagal Dachdeckerei Bremen",
                en: "North German residence with deep anthracite pitched roof and titanium-zinc dormers — Dagal Dachdeckerei Bremen",
              })}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 95vw"
              className="object-cover"
            />
          </GsapImageReveal>

          {/* Architectural Meta Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/12 pt-4 text-xs text-charcoal/70">
            <span>
              {BUSINESS.name} · {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city} ·{" "}
              {locale === "de" ? "Seit 1993" : "Since 1993"}
            </span>
            <a
              href={BUSINESS.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-charcoal hover:text-oak transition-colors"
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
              className="inline-flex items-center gap-6 font-serif text-xl sm:text-2xl text-charcoal/80 hover:text-oak transition-colors"
            >
              <span>{t(service.name)}</span>
              <span className="h-1 w-1 rounded-full bg-oak" aria-hidden="true" />
            </Link>
          ))}
        </Marquee>
      </div>

      {/* 3. SINCE 1993 CRAFTSMANSHIP & MATERIAL DETAIL */}
      <section className="py-20 sm:py-28 lg:py-36 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <GsapImageReveal parallax className="relative aspect-[4/3] w-full bg-ivory-warm">
                <Image
                  src="/images/dagal/craft-clay-tiles.jpg"
                  alt={t({
                    de: "Handwerkliche Detailaufnahme gebrannter Tonziegel an einer Titanzink-Kehle",
                    en: "Close-up architectural detail of kiln-fired clay roof tiles meeting titanium-zinc flashing",
                  })}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </GsapImageReveal>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-7">
              <BlurFade>
                <div className="inline-flex items-baseline gap-4 border-b border-oak pb-3">
                  <span className="font-serif text-5xl sm:text-6xl font-normal tabular-nums text-charcoal">
                    1993
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/70">
                    {t({
                      de: "Langjährige Erfahrung im Dachdeckerhandwerk",
                      en: "Long-standing Roofing Craftsmanship in Bremen",
                    })}
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.08}>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                  {t({
                    de: "Wetterfestes Handwerk für das norddeutsche Klima.",
                    en: "Weatherproof architecture engineered for northern skies.",
                  })}
                </h2>
              </BlurFade>

              <BlurFade delay={0.14}>
                <p className="text-base leading-[1.75] text-charcoal/80 max-w-[60ch]">
                  {t({
                    de: "Wind, Starkregen und rasche Temperaturwechsel fordern jedes Dach in Bremen heraus. Dagal Dachdeckerei verbindet solide Dachdecker- und Abdichtungstechnik mit direkter persönlicher Erreichbarkeit — von der schnellen Reparatur bis zur kompletten Neueindeckung.",
                    en: "Coastal wind, heavy rain, and seasonal temperature shifts test every roof in Bremen. Dagal Dachdeckerei pairs disciplined roofing and waterproofing technique with direct personal service — from prompt repairs to full re-roofing.",
                  })}
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="pt-2">
                  <Link
                    href="/ueber-uns"
                    className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak hover:border-oak transition-colors"
                  >
                    <span>{t({ de: "Mehr über Dagal Dachdeckerei", en: "More about Dagal Dachdeckerei" })}</span>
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
                  de: "Unsere Leistungen rund um Dach & Haus",
                  en: "Our Roofing & Building Services in Bremen",
                })}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end lg:items-end gap-4">
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 max-w-[44ch] lg:text-right">
                {t({
                  de: "Vom Steil- und Flachdach über schnelle Sturmschadenhilfe bis zu Dämmung, Trockenbau und Außenanlagen.",
                  en: "From pitched and flat roofs to prompt storm repairs, thermal insulation, drywall, and exterior paving.",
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
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-charcoal group-hover:text-oak transition-colors">
                    {t(service.name)}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-[0.95rem] leading-relaxed text-charcoal/75">
                    {t(service.shortDescription)}
                  </p>
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 text-charcoal transition-all group-hover:border-oak group-hover:bg-charcoal group-hover:text-ivory">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-6 flex justify-start">
            <Link
              href="/leistungen"
              className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak transition-colors"
            >
              <span>{t({ de: "Alle Leistungen im Detail", en: "View All Services in Detail" })}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 3D EXPLODED ROOF CONSTRUCTION VIEW */}
      <ExplodedRoofSection />

      {/* 6. ARCHITECTURAL GALLERY */}
      <section className="py-20 sm:py-28 lg:py-32 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Dacharchitektur & Materialstudien",
                  en: "Roof Architecture & Material Studies",
                })}
              </h2>
              <p className="mt-3 text-base text-charcoal/75 max-w-[58ch]">
                {t({
                  de: "Eindrücke typischer Steildach-, Flachdach- und Dachausbaulösungen. Originale Baustellenfotos von Dagal Dachdeckerei werden nach Inhaber-Freigabe ergänzt.",
                  en: "Architectural previews across pitched roofs, flat roofs, and attic conversions. Owner-supplied project photography will be published here upon approval.",
                })}
              </p>
            </div>
            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak hover:border-oak transition-colors self-start md:self-auto"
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
                        <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-oak transition-colors">
                          {t(project.title)}
                        </span>
                        <p className="mt-0.5 text-xs text-charcoal/65">
                          {t(project.caption)}
                        </p>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-oak shrink-0">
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

      {/* 7. VERIFIED GOOGLE REVIEWS */}
      <GoogleReviewsSection />

      {/* 8. WHY DAGAL & PROPOSED WORKFLOW */}
      <section className="py-20 sm:py-28 bg-ivory-warm border-b border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-6 space-y-10">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Warum Eigentümer in Bremen Dagal vertrauen",
                  en: "Why Property Owners in Bremen Trust Dagal",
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
                  de: "Ablauf Ihres Dachprojekts",
                  en: "How Your Roofing Project Unfolds",
                })}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-charcoal/65 border-l-2 border-oak pl-3.5">
                {t({
                  de: "Beispielhafter Ablauf zur Orientierung — bei akuten Sturmschäden stimmen wir sofortige Sofortmaßnahmen telefonisch ab.",
                  en: "Illustrative workflow for orientation — for urgent storm damage we coordinate immediate protection directly by phone.",
                })}
              </p>

              <ol className="mt-8 space-y-6">
                {PROPOSED_PROCESS.map((item) => (
                  <li
                    key={item.step}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 pb-6 border-b border-charcoal/10 last:border-b-0 last:pb-0"
                  >
                    <span className="font-serif text-2xl tabular-nums text-oak">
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

      {/* 9. FAQS */}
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
                        "h-5 w-5 text-oak shrink-0 transition-transform duration-200",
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

      {/* 10. FINAL CONVERSION CTA */}
      <section className="surface-architectural py-20 sm:py-28 text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ivory">
                {t({
                  de: "Dachreparatur, Sanierung oder Neueindeckung in Bremen?",
                  en: "Roof repair, renovation, or re-roofing in Bremen?",
                })}
              </h2>
              <p className="text-base sm:text-lg text-ivory/75 max-w-[58ch] leading-relaxed">
                {t({
                  de: "Fordern Sie Ihr unverbindliches Angebot an oder rufen Sie Dagal Dachdeckerei direkt für eine persönliche Einschätzung an.",
                  en: "Request a no-obligation quotation online or call Dagal Dachdeckerei directly for an honest on-site assessment.",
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
