export type Locale = "de" | "en";

export interface BilingualText {
  de: string;
  en: string;
}

export const SUPPORTED_LOCALES: readonly Locale[] = ["de", "en"] as const;
export const DEFAULT_LOCALE: Locale = "de";

export function pick(text: BilingualText, locale: Locale): string {
  return locale === "en" ? text.en : text.de;
}

export function isLocale(value: string): value is Locale {
  return value === "de" || value === "en";
}
