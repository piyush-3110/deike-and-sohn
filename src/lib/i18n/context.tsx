"use client";

import React, { createContext, useContext, useEffect } from "react";
import { pick, type BilingualText, type Locale } from "./config";

interface LocaleContextValue {
  locale: Locale;
  t: (text: BilingualText) => string;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = (text: BilingualText) => pick(text, locale);

  return (
    <LocaleContext.Provider value={{ locale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: "de",
      t: (text: BilingualText) => text.de,
    };
  }
  return ctx;
}
