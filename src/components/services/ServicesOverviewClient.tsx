"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { GsapImageReveal } from "@/components/motion/GsapReveal";

export function ServicesOverviewClient() {
  const { t } = useLanguage();

  return (
    <div className="bg-ivory">
      {/* Header Band */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <BlurFade>
                <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Bodenbeläge, Estrich & Sonnenschutz aus Meisterhand",
                    en: "Flooring, Screed & Sun Protection Crafted to Last",
                  })}
                </h1>
              </BlurFade>
            </div>
            <div className="lg:col-span-5">
              <BlurFade delay={0.1}>
                <p className="text-base leading-[1.75] text-charcoal/80">
                  {t({
                    de: "Egal welcher Belag, kommerziell oder privat — bei Bloch Bodenbeläge & Parkett bieten wir jede Art von Bodenbelagsarbeiten, Estrichherstellung und Sonnenschutzanlagen in Bremen und umzu.",
                    en: "Whether residential or commercial — Bloch Bodenbeläge & Parkett delivers every confirmed flooring discipline, screed work, and sun protection installation in Bremen and surrounding areas.",
                  })}
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Alternated Service Showcase */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-16 sm:pb-24 border-b border-charcoal/12 last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <Link href={`/leistungen/${service.slug}`} className="block group">
                    <GsapImageReveal className="relative aspect-[16/10] w-full bg-ivory-warm">
                      <Image
                        src={service.image}
                        alt={t(service.imageAlt)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </GsapImageReveal>
                  </Link>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-charcoal">
                    <Link
                      href={`/leistungen/${service.slug}`}
                      className="hover:text-oak-dark transition-colors"
                    >
                      {t(service.name)}
                    </Link>
                  </h2>
                  <p className="text-base leading-[1.75] text-charcoal/80 max-w-[58ch]">
                    {t(service.overview)}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-charcoal/75">
                    {service.benefits[t({ de: "de", en: "en" }) as "de" | "en"].map(
                      (benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-oak" />
                          <span>{benefit}</span>
                        </li>
                      )
                    )}
                  </ul>
                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/leistungen/${service.slug}`}
                      className="inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-xs font-medium uppercase tracking-[0.06em] text-ivory hover:bg-oak-dark transition-colors"
                    >
                      <span>{t({ de: "Details & FAQ", en: "Details & FAQ" })}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/angebot?service=${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal border-b border-charcoal/40 pb-0.5 hover:border-oak-dark hover:text-oak-dark transition-colors"
                    >
                      <span>{t({ de: "Angebot anfragen", en: "Request quote" })}</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Consultation Strip */}
      <section className="bg-charcoal text-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal">
              {t({
                de: "Unsicher, welcher Bodenbelag zu Ihren Räumen passt?",
                en: "Unsure which flooring best fits your space?",
              })}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ivory/75">
              {t({
                de: "Frank Bloch berät Sie persönlich und unverbindlich in Bremen und umzu.",
                en: "Frank Bloch advises you personally and with no obligation in Bremen and surrounding areas.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/angebot"
              className="inline-flex items-center gap-2 bg-oak px-6 py-3.5 text-sm font-medium text-charcoal-deep hover:bg-ivory transition-colors"
            >
              <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3.5 text-sm font-medium tabular-nums text-ivory hover:border-oak hover:text-oak transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{BUSINESS.phoneShort}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
