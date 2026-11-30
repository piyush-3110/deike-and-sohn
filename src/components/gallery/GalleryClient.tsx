"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { BUSINESS, GALLERY_ITEMS, type GalleryItem } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { BlurFade } from "@/components/motion/BlurFade";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | GalleryItem["category"];

const FILTERS: { id: CategoryFilter; label: { de: string; en: string } }[] = [
  { id: "all", label: { de: "Alle Bereiche", en: "All Spaces" } },
  { id: "bathroom", label: { de: "Bad & Feuchtraum", en: "Bathroom" } },
  { id: "stone", label: { de: "Naturstein & Detail", en: "Natural Stone" } },
  { id: "living", label: { de: "Wohnen & Boden", en: "Living & Floor" } },
];

export function GalleryClient() {
  const { t, locale } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? null : (i + 1) % visibleItems.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + visibleItems.length) % visibleItems.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, visibleItems.length]);

  return (
    <div className="bg-ivory">
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-charcoal/12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <BlurFade>
                <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
                  {t({
                    de: "Materialwelten & Projektgalerie",
                    en: "Material Studies & Project Gallery",
                  })}
                </h1>
              </BlurFade>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <BlurFade delay={0.1}>
                <p className="text-base leading-[1.75] text-charcoal/80">
                  {t({
                    de: "Architektonische Gestaltungsbeispiele für Bad, Naturstein und Wohnflächen. Aktuelle Baustellen- und Referenzfotos von Klevis Shehu finden Sie auch direkt im Google-Unternehmensprofil und werden nach Freigabe hier ergänzt.",
                    en: "Architectural previews for bathrooms, natural stone, and living floors. Recent photos can also be viewed on our Google Business Profile and owner-supplied project photography will be published here upon approval.",
                  })}
                </p>
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-oak-dark hover:text-charcoal transition-colors"
                >
                  <span>{t({ de: "Fotos auf Google ansehen", en: "View Photos on Google" })}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </BlurFade>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setActiveIndex(null);
                  }}
                  aria-pressed={active}
                  className={cn(
                    "px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] border transition-colors cursor-pointer",
                    active
                      ? "bg-charcoal text-ivory border-charcoal"
                      : "bg-transparent text-charcoal/75 border-charcoal/20 hover:border-charcoal hover:text-charcoal"
                  )}
                >
                  {t(item.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {visibleItems.map((item, idx) => {
              const span =
                idx % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5";
              return (
                <figure key={item.id} className={`${span} group`}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-offset-4"
                  >
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[420px] w-full overflow-hidden bg-ivory-warm">
                      <Image
                        src={item.src}
                        alt={t(item.title)}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-charcoal/12 pt-3">
                      <div>
                        <span className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-oak-dark transition-colors">
                          {t(item.title)}
                        </span>
                        <p className="mt-1 text-xs text-charcoal/65">
                          {t(item.caption)}
                        </p>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-oak-dark shrink-0">
                        {t(item.categoryLabel)}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>

          <div className="mt-16 pt-12 border-t border-charcoal/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl sm:text-3xl text-charcoal">
              {t({
                de: "Möchten Sie Ihr Bad oder Ihre Böden neu gestalten?",
                en: "Looking to renovate your bathroom or tiled floors?",
              })}
            </p>
            <Link
              href="/angebot"
              className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
            >
              <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeIndex !== null && visibleItems[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(visibleItems[activeIndex].title)}
            className="fixed inset-0 z-[100] bg-charcoal-deep/95 flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between text-ivory mb-4">
                <div>
                  <p className="font-serif text-2xl">{t(visibleItems[activeIndex].title)}</p>
                  <p className="text-xs text-ivory/65 tabular-nums">
                    {activeIndex + 1} / {visibleItems.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={locale === "de" ? "Schließen" : "Close"}
                  className="h-10 w-10 inline-flex items-center justify-center border border-ivory/25 text-ivory hover:border-oak hover:text-oak cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-charcoal">
                <Image
                  src={visibleItems[activeIndex].src}
                  alt={t(visibleItems[activeIndex].title)}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 text-ivory/80">
                <p className="text-sm">{t(visibleItems[activeIndex].caption)}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label={locale === "de" ? "Vorheriges Bild" : "Previous image"}
                    className="h-10 w-10 inline-flex items-center justify-center border border-ivory/25 hover:border-oak hover:text-oak cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                    aria-label={locale === "de" ? "Nächstes Bild" : "Next image"}
                    className="h-10 w-10 inline-flex items-center justify-center border border-ivory/25 hover:border-oak hover:text-oak cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
