import React from "react";
import { LocaleProvider } from "@/lib/i18n/context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBusinessJsonLd } from "@/components/seo/StructuredData";
import type { Locale } from "@/lib/i18n/config";

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LocaleProvider locale={locale}>
      <LocalBusinessJsonLd locale={locale} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-pine focus:text-plaster focus:px-4 focus:py-2 focus:text-sm"
      >
        {locale === "de" ? "Zum Hauptinhalt springen" : "Skip to main content"}
      </a>
      <Header locale={locale} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
    </LocaleProvider>
  );
}
