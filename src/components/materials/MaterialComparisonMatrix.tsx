"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { MATERIALS, type InsulationMaterial } from "@/lib/materials";
import { pick, type Locale } from "@/lib/i18n/config";

type FilterKey = "all" | "mauerwerk" | "dach" | "decke" | "verstrich";

export function MaterialComparisonMatrix({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filters: { key: FilterKey; label: { de: string; en: string } }[] = [
    { key: "all", label: { de: "Alle Materialien", en: "All Materials" } },
    { key: "mauerwerk", label: { de: "Zweischaliges Mauerwerk", en: "Cavity Masonry" } },
    { key: "dach", label: { de: "Dachschräge & Dach", en: "Pitched Roof" } },
    { key: "decke", label: { de: "Hohldecke & Dachboden", en: "Ceiling & Attic" } },
    { key: "verstrich", label: { de: "Dachpfannenverstrich", en: "Roof-Tile Joint Seal" } },
  ];

  const visible: InsulationMaterial[] =
    filter === "all"
      ? MATERIALS
      : MATERIALS.filter((m) => m.filterTags.includes(filter));

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label={locale === "de" ? "Nach Einsatzbereich filtern" : "Filter by application"}
        className="flex flex-wrap gap-2 pb-8 border-b border-rule"
      >
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.key)}
              className={`border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "border-pine bg-pine text-plaster"
                  : "border-rule bg-plaster text-ink hover:border-pine hover:bg-stone"
              }`}
            >
              {pick(f.label, locale)}
            </button>
          );
        })}
      </div>

      {/* Editorial Structured Rows (avoiding generic equal-card grids) */}
      <div className="divide-y divide-rule">
        {visible.map((mat) => (
          <article
            key={mat.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-9 sm:py-11"
          >
            <div className="lg:col-span-4 space-y-2">
              <h3 className="font-serif text-2xl font-medium text-pine">
                {pick(mat.name, locale)}
              </h3>
              <p className="text-xs font-medium text-moss">{pick(mat.category, locale)}</p>
              <p className="pt-2 text-sm leading-relaxed text-muted">
                {pick(mat.summary, locale)}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-rule pt-4 lg:pt-0 lg:pl-6 text-sm">
              <div>
                <span className="block text-xs font-medium text-muted">
                  {locale === "de" ? "Grundstoff / Aufbau" : "Base Material"}
                </span>
                <span className="text-ink">{pick(mat.origin, locale)}</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-muted">
                  {locale === "de" ? "Brandschutz / Beständigkeit" : "Fire / Durability"}
                </span>
                <span className="text-ink">{pick(mat.fireBehavior, locale)}</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-muted">
                  {locale === "de" ? "Typische Hohlraumstärke" : "Typical Cavity Depth"}
                </span>
                <span className="font-mono text-xs text-pine">{pick(mat.minCavity, locale)}</span>
              </div>
              <div>
                <span className="block text-xs font-medium text-muted">
                  {locale === "de" ? "Wärme- & Hitzeschutz" : "Thermal & Summer Performance"}
                </span>
                <span className="text-ink">{pick(mat.summerHeatRating, locale)}</span>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4 border-t lg:border-t-0 lg:border-l border-rule pt-4 lg:pt-0 lg:pl-6">
              <div>
                <span className="block text-xs font-medium text-muted mb-2">
                  {locale === "de" ? "Wesentliche Vorteile" : "Key Advantages"}
                </span>
                <ul className="space-y-1.5 text-sm text-ink">
                  {mat.advantages.map((adv, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                      <span>{pick(adv, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="block text-xs font-medium text-muted mb-1.5">
                  {locale === "de" ? "Einsatzbereiche" : "Applications"}
                </span>
                <p className="text-xs leading-relaxed text-pine font-medium">
                  {mat.applications.map((a) => pick(a, locale)).join(" · ")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
