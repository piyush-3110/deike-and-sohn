"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Locale, BilingualText } from "@/lib/business";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (text: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "dagal-dachdeckerei-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Default strictly to German ("de") on initial render
  const [locale, setLocaleState] = useState<Locale>("de");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "de" || saved === "en") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "de";
      }
    } catch {
      document.documentElement.lang = "de";
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "de" ? "en" : "de";
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (text: BilingualText) => (locale === "en" ? text.en : text.de),
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
