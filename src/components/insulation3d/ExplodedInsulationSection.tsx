"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n/config";

const ExplodedInsulationCanvas = dynamic(
  () =>
    import("./ExplodedInsulationCanvas").then((m) => m.ExplodedInsulationCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-[480px] w-full border border-plaster/15 bg-pine-deep flex items-center justify-center text-sm text-plaster/70">
        3D-Bauteilmodell wird geladen…
      </div>
    ),
  }
);

export function ExplodedInsulationSection({ locale }: { locale: Locale }) {
  return (
    <section
      aria-labelledby="cutaway-3d-heading"
      className="surface-architectural py-20 sm:py-28 text-plaster"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
          <div className="lg:col-span-7">
            <h2
              id="cutaway-3d-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.02em] text-plaster"
            >
              {locale === "de"
                ? "Wie Einblasdämmung im Bauteil wirkt — Schicht für Schicht."
                : "How blow-in insulation works inside your building — layer by layer."}
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm sm:text-base leading-relaxed text-plaster/80">
              {locale === "de"
                ? "Digitales Schnittmodell nach Vorbild unserer Ausstellungsmodelle in Lehrte / Ahlten: Drehen Sie das Bauteil, wechseln Sie zwischen Hohlmauer und Dachschräge und prüfen Sie jede Funktionsschicht im Detail."
                : "A digital cutaway inspired by the physical models in our Lehrte / Ahlten showroom: rotate the assembly, switch between cavity wall and pitched roof, and inspect every functional layer."}
            </p>
          </div>
        </div>

        <ExplodedInsulationCanvas locale={locale} />
      </div>
    </section>
  );
}
