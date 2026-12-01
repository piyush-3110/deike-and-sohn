import type { Metadata } from "next";
import type { Locale } from "./config";

export type RouteKey =
  | "home"
  | "blowIn"
  | "materials"
  | "services"
  | "service:hohlmauer"
  | "service:hohldecken"
  | "service:dachboden"
  | "service:dachschraegen"
  | "service:kniestock"
  | "service:verstrich"
  | "about"
  | "references"
  | "faq"
  | "quote"
  | "contact"
  | "imprint"
  | "privacy";

export const ROUTE_PATHS: Record<RouteKey, { de: string; en: string }> = {
  home: { de: "/de", en: "/en" },
  blowIn: { de: "/de/einblasdaemmung", en: "/en/blow-in-insulation" },
  materials: { de: "/de/daemmstoffe", en: "/en/insulation-materials" },
  services: { de: "/de/leistungen", en: "/en/services" },
  "service:hohlmauer": {
    de: "/de/leistungen/hohlmauer-daemmung",
    en: "/en/services/cavity-wall-insulation",
  },
  "service:hohldecken": {
    de: "/de/leistungen/hohldecken-daemmung",
    en: "/en/services/hollow-ceiling-insulation",
  },
  "service:dachboden": {
    de: "/de/leistungen/dachbodendaemmung",
    en: "/en/services/attic-floor-insulation",
  },
  "service:dachschraegen": {
    de: "/de/leistungen/dachschraegen-daemmung",
    en: "/en/services/pitched-roof-insulation",
  },
  "service:kniestock": {
    de: "/de/leistungen/kniestock-daemmung",
    en: "/en/services/knee-wall-insulation",
  },
  "service:verstrich": {
    de: "/de/leistungen/dachpfannen-verstrichsanierung",
    en: "/en/services/roof-tile-joint-restoration",
  },
  about: { de: "/de/ueber-uns", en: "/en/about" },
  references: { de: "/de/referenzen", en: "/en/references" },
  faq: { de: "/de/faq", en: "/en/faq" },
  quote: { de: "/de/angebot", en: "/en/quote" },
  contact: { de: "/de/kontakt", en: "/en/contact" },
  imprint: { de: "/de/impressum", en: "/en/imprint" },
  privacy: { de: "/de/datenschutz", en: "/en/privacy" },
};

export function routePath(key: RouteKey, locale: Locale): string {
  return ROUTE_PATHS[key][locale];
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
  const normalized = currentPathname.replace(/\/+$/, "") || "/de";
  for (const pair of Object.values(ROUTE_PATHS)) {
    if (pair.de === normalized || pair.en === normalized) {
      return pair[targetLocale];
    }
  }
  if (normalized.startsWith("/en")) {
    return targetLocale === "de" ? "/de" : normalized;
  }
  return targetLocale === "en" ? "/en" : "/de";
}

export function buildAlternates(
  key: RouteKey,
  locale: Locale
): Metadata["alternates"] {
  const pair = ROUTE_PATHS[key];
  return {
    canonical: pair[locale],
    languages: {
      "de-DE": pair.de,
      en: pair.en,
      "x-default": pair.de,
    },
  };
}
