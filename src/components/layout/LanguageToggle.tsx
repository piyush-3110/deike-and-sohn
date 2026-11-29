"use client";

import React from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LanguageToggle({ variant = "light", className }: LanguageToggleProps) {
  const { locale, setLocale } = useLanguage();
  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label={locale === "de" ? "Sprache wählen" : "Select language"}
      className={cn(
        "relative inline-flex items-center p-0.5 border text-xs font-medium tracking-[0.08em] uppercase select-none",
        isDark
          ? "border-ivory/25 bg-charcoal-deep/60"
          : "border-charcoal/20 bg-ivory-warm/70",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("de")}
        aria-pressed={locale === "de"}
        className={cn(
          "relative z-10 px-2.5 py-1 transition-colors duration-200 cursor-pointer",
          locale === "de"
            ? "text-white"
            : isDark
              ? "text-ivory/65 hover:text-ivory"
              : "text-charcoal/65 hover:text-charcoal"
        )}
      >
        {locale === "de" && (
          <motion.span
            layoutId={`lang-pill-${variant}`}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="absolute inset-0 -z-10 bg-charcoal"
          />
        )}
        DE
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={cn(
          "relative z-10 px-2.5 py-1 transition-colors duration-200 cursor-pointer",
          locale === "en"
            ? "text-white"
            : isDark
              ? "text-ivory/65 hover:text-ivory"
              : "text-charcoal/65 hover:text-charcoal"
        )}
      >
        {locale === "en" && (
          <motion.span
            layoutId={`lang-pill-${variant}`}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="absolute inset-0 -z-10 bg-oak-dark"
          />
        )}
        EN
      </button>
    </div>
  );
}
