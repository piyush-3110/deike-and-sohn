"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS, GALLERY_ITEMS, SERVICES } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { Marquee } from "@/components/motion/Marquee";
import { GsapImageReveal } from "@/components/motion/GsapReveal";

const VERIFIED_STRENGTHS = [
  {
    title: { de: "Persönliche Beratung", en: "Personal Consultation" },
    body: {
      de: "Nutzen Sie unsere Erfahrung und lassen Sie sich persönlich beraten — auf Wunsch direkt bei Ihnen vor Ort in Bremen und umzu.",
      en: "Draw directly on our experience with personal consultation — on request directly at your property in Bremen and surrounding areas.",
    },
  },
  {
    title: { de: "Hochqualitative Materialien", en: "High-Quality Materials" },
    body: {
      de: "Sorgfältig abgestimmte Bodenbeläge und Untergrundsysteme, ausgewählt nach Nutzung, Raumklima und Langlebigkeit.",
      en: "Carefully matched floor coverings and substrate systems chosen for daily wear, indoor comfort, and lasting performance.",
    },
  },
  {
    title: { de: "Privat & Gewerbe", en: "Residential & Commercial" },
    body: {
      de: "Egal welcher Belag, ob privater Wohnraum, Arztpraxis oder stark frequentiertes Objekt wie der Flughafen Bremen.",
      en: "Whatever the surface — private living spaces, medical practices, or heavily trafficked venues such as Bremen Airport.",
    },
  },
  {
    title: { de: "Faire Preise & Zuverlässigkeit", en: "Fair Pricing & Reliability" },
    body: {
      de: "Transparente, nachvollziehbare Angebote nach Bestandsaufnahme — fachgerecht, sauber und termintreu ausgeführt.",
      en: "Clear, transparent quotations following an assessment of your space — executed cleanly and dependably.",
    },
  },
];

const PROPOSED_PROCESS = [
  {
    step: "01",
    title: { de: "Unverbindliche Anfrage", en: "Initial Enquiry" },
    body: {
      de: "Schildern Sie uns Ihr Vorhaben telefonisch oder über unser strukturiertes Angebotsformular.",
      en: "Share your flooring project by phone or via our structured quotation form.",
    },
  },
  {
    step: "02",
    title: { de: "Persönliches Beratungsgespräch", en: "Personal Consultation" },
    body: {
      de: "Wir besprechen Materialwünsche, prüfen den Untergrund und klären alle technischen Details vor Ort.",
      en: "We review material options, inspect the subfloor, and clarify all technical details on site.",
    },
  },
  {
    step: "03",
    title: { de: "Transparentes Angebot", en: "Transparent Quotation" },
    body: {
      de: "Sie erhalten ein nachvollziehbares Angebot auf Basis Ihrer konkreten Flächen und Anforderungen.",
      en: "You receive a clear quotation tailored to your exact surfaces and requirements.",
    },
  },
  {
    step: "04",
    title: { de: "Fachgerechte Ausführung", en: "Precision Installation" },
    body: {
      de: "Von der Untergrundvorbereitung über die Verlegung bis zum sauberen Abschluss an Wänden und Übergängen.",
      en: "From substrate preparation and installation right through to crisp wall and threshold finishes.",
    },
  },
];

export function HomeClient() {
  const { t, locale } = useLanguage();
  const featuredProjects = GALLERY_ITEMS.slice(0, 4);

  return (
    <div>
      {/* 1. ARCHITECTURAL HERO */}
      <section className="relative bg-ivory pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-10 sm:pb-14">
            <div className="lg:col-span-7">
              <BlurFade duration={0.65}>
                <h1 className="font-serif text-[clamp(2.85rem,5.6vw,5.35rem)] font-normal leading-[1.03] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Böden, die Räume prägen.",
                    en: "Floors that shape architectural space.",
                  })}
                </h1>
              </BlurFade>
            </div>

            <div className="lg:col-span-5 lg:pb-2 space-y-6">
              <BlurFade delay={0.12}>
                <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-charcoal/80 max-w-[54ch]">
                  {t({
                    de: "Mit über 35 Jahren Erfahrung als Bodenleger in Bremen verlegen wir Parkett, Dielen, Linoleum, Teppich- und Designbeläge sowie Estrich und Sonnenschutz — persönlich beraten durch Frank Bloch.",
                    en: "With over 35 years of flooring craftsmanship in Bremen, we install parquet, solid planks, linoleum, carpet, resilient coverings, screed, and sun protection — personally advised by Frank Bloch.",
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
                  <Link
                    href="/leistungen"
                    className="inline-flex items-center gap-2 border border-charcoal/30 bg-transparent px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-charcoal transition-colors hover:border-charcoal hover:bg-ivory-warm"
                  >
                    <span>{t({ de: "Leistungen entdecken", en: "Explore Services" })}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </BlurFade>
            </div>
          </div>

          {/* Large Architectural Hero Image */}
          <GsapImageReveal parallax className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-ivory-warm">
            <Image
              src="/images/hero-oak-parquet.jpg"
              alt={t({
                de: "Warmes Eichen-Fischgrätparkett in einem lichtdurchfluteten Wohnraum — Bloch Bodenbeläge & Parkett Bremen",
                en: "Warm natural oak herringbone parquet in a sunlit interior — Bloch Bodenbeläge & Parkett Bremen",
              })}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 95vw"
              className="object-cover"
            />
          </GsapImageReveal>

          {/* Subtle Architectural Meta Bar under Hero Image */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/12 pt-4 text-xs text-charcoal/65">
            <span>
              {BUSINESS.name} · {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
            </span>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 font-medium text-charcoal tabular-nums hover:text-oak-dark transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-oak-dark" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. RESTRAINED EDITORIAL SERVICE MARQUEE */}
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

      {/* 3. EXPERIENCE & CRAFTSMANSHIP SECTION (35+ YEARS VERIFIED) */}
      <section className="py-20 sm:py-28 lg:py-36 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <GsapImageReveal parallax className="relative aspect-[4/3] w-full bg-ivory-warm">
                <Image
                  src="/images/craft-oak-detail.jpg"
                  alt={t({
                    de: "Detailaufnahme handwerklich verlegter Eichendielen mit präzisem Wandabschluss",
                    en: "Close-up of precision-laid natural oak planks meeting an architectural baseboard",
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
                    35+
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal/70">
                    {t({
                      de: "Jahre Erfahrung im Bodenlegerhandwerk",
                      en: "Years of Flooring Craftsmanship",
                    })}
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.08}>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                  {t({
                    de: "Handwerkliche Ruhe, persönliche Beratung und Leidenschaft für schöne Böden.",
                    en: "Calm craftsmanship, personal advice, and a passion for enduring floors.",
                  })}
                </h2>
              </BlurFade>

              <BlurFade delay={0.14}>
                <p className="text-base leading-[1.75] text-charcoal/80 max-w-[60ch]">
                  {t({
                    de: "„Mit über 35 Jahren Erfahrung als Bodenleger und der Leidenschaft für schöne Böden stehe ich Ihnen mit meinem kompetenten Team zur Verfügung. Egal welcher Belag, kommerziell oder privat — wir lieben es, die richtige Lösung für jede Situation zu finden.“",
                    en: "“With over 35 years of experience as a flooring craftsman and a passion for fine floors, my team and I are at your side. Whatever the covering, commercial or residential — we take pride in finding the right solution for every space.”",
                  })}
                </p>
                <p className="mt-4 font-serif text-xl italic text-charcoal">
                  — {BUSINESS.owner}
                </p>
              </BlurFade>

              <BlurFade delay={0.2}>
                <div className="pt-2">
                  <Link
                    href="/ueber-uns"
                    className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak-dark hover:border-oak-dark transition-colors"
                  >
                    <span>{t({ de: "Mehr über Bloch Bodenbeläge & Parkett", en: "More about Bloch Bodenbeläge & Parkett" })}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW — ARCHITECTURAL EDITORIAL DIRECTORY */}
      <section className="py-20 sm:py-28 bg-white border-y border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 sm:pb-16 border-b border-charcoal/15">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Unsere Leistungen für Bremen und umzu",
                  en: "Our Flooring & Surface Services in Bremen",
                })}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end lg:items-end gap-4">
              <p className="text-sm sm:text-base leading-relaxed text-charcoal/75 max-w-[44ch] lg:text-right">
                {t({
                  de: "Alle bestätigten Gewerke aus einer Hand — vom fachgerechten Estrich über edles Parkett bis zu Objektbelägen und Sonnenschutz.",
                  en: "Every confirmed discipline from one hand — from precision screed and natural parquet to commercial coverings and sun protection.",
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
              <span>{t({ de: "Alle Leistungen im Detail ansehen", en: "View All Services in Detail" })}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECT GALLERY — GENUINE EXISTING PROJECT PHOTOS */}
      <section className="py-20 sm:py-28 lg:py-32 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <h2 className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Ausgewählte Referenzen",
                  en: "Selected Reference Projects",
                })}
              </h2>
              <p className="mt-3 text-base text-charcoal/75 max-w-[54ch]">
                {t({
                  de: "Originalaufnahmen abgeschlossener Arbeiten von Bloch Bodenbeläge & Parkett — vom Flughafen Bremen bis zum privaten Badezimmer.",
                  en: "Original photographs of completed installations by Bloch Bodenbeläge & Parkett — from Bremen Airport to private residential rooms.",
                })}
              </p>
            </div>
            <Link
              href="/galerie"
              className="inline-flex items-center gap-2 text-sm font-medium text-charcoal border-b border-charcoal pb-1 hover:text-oak-dark hover:border-oak-dark transition-colors self-start md:self-auto"
            >
              <span>{t({ de: "Gesamte Galerie ansehen", en: "Explore Full Gallery" })}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {featuredProjects.map((project, idx) => {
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

      {/* 6. WHY BLOCH & PROPOSED CUSTOMER JOURNEY */}
      <section className="py-20 sm:py-28 bg-ivory-warm border-t border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left: Verified Strengths */}
            <div className="lg:col-span-6 space-y-10">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "Warum Kunden in Bremen auf Frank Bloch vertrauen",
                  en: "Why Clients in Bremen Trust Frank Bloch",
                })}
              </h2>
              <div className="divide-y divide-charcoal/14 border-t border-charcoal/14">
                {VERIFIED_STRENGTHS.map((item) => (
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

            {/* Right: Proposed Process (Clearly Distinguished) */}
            <div className="lg:col-span-6 bg-white p-8 sm:p-10 lg:p-12 border border-charcoal/10">
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-normal leading-[1.12] tracking-[-0.02em] text-charcoal">
                {t({
                  de: "So begleiten wir Ihr Projekt",
                  en: "How We Guide Your Project",
                })}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-charcoal/65 border-l-2 border-oak pl-3.5">
                {t({
                  de: "Hinweis: Beispielhafter Ablauf zur Orientierung — den genauen Projektablauf stimmen wir stets individuell im persönlichen Beratungsgespräch mit Ihnen ab.",
                  en: "Note: Proposed workflow for orientation — the exact sequence and schedule are always agreed personally with you.",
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

      {/* 7. ARCHITECTURAL CONVERSION CTA */}
      <section className="surface-architectural py-20 sm:py-28 text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ivory">
                {t({
                  de: "Bereit für einen neuen Boden in Bremen und umzu?",
                  en: "Ready for a new floor in Bremen and surrounding areas?",
                })}
              </h2>
              <p className="text-base sm:text-lg text-ivory/75 max-w-[58ch] leading-relaxed">
                {t({
                  de: "Fordern Sie Ihr unverbindliches Angebot an oder vereinbaren Sie direkt ein kostenloses Beratungsgespräch mit Frank Bloch.",
                  en: "Request your no-obligation quotation online or call directly to arrange a complimentary consultation with Frank Bloch.",
                })}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <Link
                href="/angebot"
                className="inline-flex items-center justify-center gap-2 bg-oak px-7 py-4 text-sm font-medium tracking-[0.03em] text-charcoal-deep hover:bg-ivory transition-colors w-full sm:w-auto lg:w-full"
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
                  {locale === "de" ? "Jetzt anrufen: " : "Call now: "}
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
