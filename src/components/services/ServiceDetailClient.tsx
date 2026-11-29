"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Phone } from "lucide-react";
import { BUSINESS, SERVICES, type ServiceItem } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { GsapImageReveal } from "@/components/motion/GsapReveal";
import { cn } from "@/lib/utils";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { t, locale } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <div className="bg-ivory">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-charcoal/10 bg-ivory-warm/60"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-3.5 flex items-center gap-2 text-xs text-charcoal/70">
          <Link href="/" className="hover:text-charcoal transition-colors">
            {t({ de: "Startseite", en: "Home" })}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-charcoal/40" aria-hidden="true" />
          <Link href="/leistungen" className="hover:text-charcoal transition-colors">
            {t({ de: "Leistungen", en: "Services" })}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-charcoal/40" aria-hidden="true" />
          <span className="text-charcoal font-medium">{t(service.name)}</span>
        </div>
      </nav>

      {/* Hero Split */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <BlurFade>
                <h1 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
                  {t(service.name)}
                </h1>
              </BlurFade>
              <BlurFade delay={0.08}>
                <p className="text-base sm:text-lg leading-[1.75] text-charcoal/80 max-w-[58ch]">
                  {t(service.overview)}
                </p>
              </BlurFade>
              <BlurFade delay={0.14}>
                <p className="text-sm sm:text-base leading-[1.75] text-charcoal/75 max-w-[58ch]">
                  {t(service.craftDetails)}
                </p>
              </BlurFade>
              <BlurFade delay={0.2}>
                <div className="pt-3 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={`/angebot?service=${service.slug}`}
                    className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
                  >
                    <span>
                      {t({
                        de: `Angebot für ${service.name.de} anfordern`,
                        en: `Request ${service.name.en} Quote`,
                      })}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 border border-charcoal/25 px-5 py-3.5 text-sm font-medium tabular-nums text-charcoal hover:border-charcoal transition-colors"
                  >
                    <Phone className="h-4 w-4 text-oak-dark" aria-hidden="true" />
                    <span>{BUSINESS.phoneShort}</span>
                  </a>
                </div>
              </BlurFade>
            </div>

            <div className="lg:col-span-6">
              <GsapImageReveal parallax className="relative aspect-[4/3] w-full bg-ivory-warm">
                <Image
                  src={service.image}
                  alt={t(service.imageAlt)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </GsapImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Suitable Spaces & Benefits */}
      <section className="py-16 sm:py-24 bg-white border-y border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
              {t({ de: "Typische Einsatzbereiche", en: "Typical Applications" })}
            </h2>
            <ul className="mt-6 divide-y divide-charcoal/10 border-t border-charcoal/10">
              {service.suitableFor[locale].map((area) => (
                <li key={area} className="py-4 text-base text-charcoal/85">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
              {t({
                de: "Worauf wir bei der Ausführung achten",
                en: "What Defines Our Execution",
              })}
            </h2>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.benefits[locale].map((benefit) => (
                <li
                  key={benefit}
                  className="border-t border-oak pt-4 text-sm sm:text-base leading-relaxed text-charcoal/80"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-16 sm:py-24 bg-ivory">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal mb-8">
              {t({ de: "Häufige Fragen", en: "Frequently Asked Questions" })}
            </h2>
            <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question.de}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-charcoal">
                        {t(faq.question)}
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
                        {t(faq.answer)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Services Internal Links */}
      <section className="py-16 bg-ivory-warm border-t border-charcoal/10">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
              {t({ de: "Weitere Leistungen", en: "Further Services" })}
            </h2>
            <Link
              href="/leistungen"
              className="text-xs font-medium uppercase tracking-[0.12em] text-oak-dark hover:text-charcoal"
            >
              {t({ de: "Alle anzeigen", en: "View all" })}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/leistungen/${item.slug}`}
                className="group bg-white p-6 border border-charcoal/10 hover:border-oak transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-oak-dark transition-colors">
                    {t(item.name)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
                    {t(item.shortDescription)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-charcoal group-hover:text-oak-dark">
                  <span>{t({ de: "Mehr erfahren", en: "Learn more" })}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
