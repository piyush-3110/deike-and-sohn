"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "@/lib/i18n/context";

const ExplodedRoofView = dynamic(
  () => import("@/components/roof3d/ExplodedRoofView").then((m) => m.ExplodedRoofView),
  {
    ssr: false,
    loading: () => (
      <div className="h-[460px] w-full bg-charcoal-deep border border-ivory/12 flex items-center justify-center text-sm text-ivory/60">
        3D-Dachaufbau wird geladen…
      </div>
    ),
  }
);

export function ExplodedRoofSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="roof-3d-heading"
      className="surface-architectural py-20 sm:py-28 lg:py-32 text-ivory"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 sm:pb-14">
          <div className="lg:col-span-7">
            <h2
              id="roof-3d-heading"
              className="font-serif text-[clamp(2.15rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ivory"
            >
              {t({
                de: "Was ein gutes Dach im Inneren ausmacht.",
                en: "What defines a lasting roof beneath the surface.",
              })}
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm sm:text-base leading-relaxed text-ivory/75">
              {t({
                de: "Erkunden Sie interaktiv die sieben konstruktiven Schichten eines modernen Steildachs — von den Tonziegeln über Hinterlüftung und Unterspannbahn bis zu Dämmung und Sparren.",
                en: "Interactively inspect all seven structural layers of a modern pitched roof — from clay tiles, ventilation battens, and membrane down to insulation and rafters.",
              })}
            </p>
          </div>
        </div>

        <ExplodedRoofView />
      </div>
    </section>
  );
}
