"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="bg-ivory py-24 sm:py-36">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8 text-center space-y-6">
        <p className="font-serif text-7xl sm:text-8xl tabular-nums text-oak">404</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal">
          {t({
            de: "Diese Seite wurde nicht gefunden.",
            en: "This page could not be found.",
          })}
        </h1>
        <p className="text-base text-charcoal/75">
          {t({
            de: "Möglicherweise wurde der Link verschoben. Kehren Sie gerne zur Startseite oder zu unseren Leistungen zurück.",
            en: "The link may have moved. Please return to the homepage or browse our services.",
          })}
        </p>
        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t({ de: "Zur Startseite", en: "Back to Home" })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
