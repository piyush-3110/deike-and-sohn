"use client";

import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { QuoteWizardClient } from "@/components/quote/QuoteWizardClient";

export function QuotePageShell() {
  const { t } = useLanguage();

  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <h1 className="font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] font-normal leading-[1.06] tracking-[-0.025em] text-charcoal">
              {t({
                de: "Unverbindliches Angebot anfordern",
                en: "Request a Free Quotation",
              })}
            </h1>
            <p className="text-base leading-[1.75] text-charcoal/80">
              {t({
                de: "In wenigen Schritten schildern Sie uns Ihr Vorhaben. So können wir Ihr Projekt optimal vorbereiten und ein persönliches Beratungsgespräch vereinbaren.",
                en: "Share your project details in a few concise steps so we can prepare effectively and arrange a personal consultation.",
              })}
            </p>

            <div className="pt-4 border-t border-charcoal/15 space-y-3 text-sm text-charcoal/80">
              <p className="font-medium text-charcoal">
                {t({ de: "Oder direkt persönlich erreichen:", en: "Or reach us directly:" })}
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2.5 tabular-nums hover:text-oak-dark transition-colors"
              >
                <Phone className="h-4 w-4 text-oak-dark" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.emailHref}
                className="flex items-center gap-2.5 hover:text-oak-dark transition-colors"
              >
                <Mail className="h-4 w-4 text-oak-dark" />
                <span>{BUSINESS.email}</span>
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-oak-dark shrink-0 mt-0.5" />
                <span>
                  {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <QuoteWizardClient />
          </div>
        </div>
      </div>
    </div>
  );
}
