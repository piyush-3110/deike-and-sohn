"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { pick, type BilingualText, type Locale } from "@/lib/i18n/config";

export interface AccordionItem {
  id: string;
  category?: "technik" | "ablauf" | "foerderung";
  question: BilingualText;
  answer: BilingualText;
}

export function FaqAccordion({
  items,
  locale,
  showCategories = false,
}: {
  items: AccordionItem[];
  locale: Locale;
  showCategories?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [cat, setCat] = useState<"all" | "technik" | "ablauf" | "foerderung">("all");

  const filtered =
    !showCategories || cat === "all"
      ? items
      : items.filter((item) => item.category === cat);

  const cats = [
    { key: "all" as const, label: { de: "Alle Fragen", en: "All Questions" } },
    { key: "technik" as const, label: { de: "Technik & Bauphysik", en: "Technical & Building Physics" } },
    { key: "ablauf" as const, label: { de: "Ablauf & Vor-Ort-Termin", en: "Process & On-Site Visit" } },
    { key: "foerderung" as const, label: { de: "Förderung (BAFA / § 35c)", en: "Grants & Tax Incentives" } },
  ];

  return (
    <div>
      {showCategories && (
        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={`border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                cat === c.key
                  ? "border-pine bg-pine text-plaster"
                  : "border-rule bg-plaster text-ink hover:border-pine hover:bg-stone"
              }`}
            >
              {pick(c.label, locale)}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-rule border-y border-rule">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-moss"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-pine">
                    {pick(item.question, locale)}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-rule text-pine">
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="pb-6 pr-10 text-sm sm:text-base leading-relaxed text-muted max-w-3xl"
                >
                  {pick(item.answer, locale)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
