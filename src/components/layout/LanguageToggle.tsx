"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLocalePath } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

export function LanguageToggle({
  locale,
  inverted = false,
}: {
  locale: Locale;
  inverted?: boolean;
}) {
  const pathname = usePathname() || `/${locale}`;
  const deHref = switchLocalePath(pathname, "de");
  const enHref = switchLocalePath(pathname, "en");

  const activeCls = inverted
    ? "bg-plaster text-pine font-semibold"
    : "bg-pine text-plaster font-semibold";
  const idleCls = inverted
    ? "text-plaster/75 hover:text-plaster"
    : "text-muted hover:text-pine";

  return (
    <div
      role="group"
      aria-label={locale === "de" ? "Sprache wählen" : "Select language"}
      className={`inline-flex items-center border ${
        inverted ? "border-plaster/25" : "border-rule"
      } text-xs tracking-wide`}
    >
      <Link
        href={deHref}
        hrefLang="de"
        aria-current={locale === "de" ? "true" : undefined}
        className={`px-2.5 py-1.5 transition-colors ${
          locale === "de" ? activeCls : idleCls
        }`}
      >
        DE
      </Link>
      <Link
        href={enHref}
        hrefLang="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={`px-2.5 py-1.5 transition-colors ${
          locale === "en" ? activeCls : idleCls
        }`}
      >
        EN
      </Link>
    </div>
  );
}
