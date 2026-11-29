"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: { de: "Startseite", en: "Home" } },
  { href: "/leistungen", label: { de: "Leistungen", en: "Services" } },
  { href: "/galerie", label: { de: "Galerie", en: "Gallery" } },
  { href: "/ueber-uns", label: { de: "Über uns", en: "About" } },
  { href: "/kontakt", label: { de: "Kontakt", en: "Contact" } },
];

export function Header() {
  const pathname = usePathname();
  const { t, locale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300 border-b",
        scrolled
          ? "bg-ivory/95 backdrop-blur-sm border-charcoal/12"
          : "bg-ivory border-charcoal/8"
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex flex-col leading-none focus-visible:outline-offset-4"
        >
          <span className="font-serif text-2xl sm:text-[1.65rem] font-medium tracking-[-0.02em] text-charcoal transition-colors group-hover:text-oak-dark">
            Bloch
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal/65">
            {locale === "de" ? "Bodenbeläge & Parkett" : "Flooring & Parquet"}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label={locale === "de" ? "Hauptnavigation" : "Primary navigation"}
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium tracking-[0.02em] transition-colors",
                  active
                    ? "text-charcoal"
                    : "text-charcoal/70 hover:text-charcoal"
                )}
              >
                {t(item.label)}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-oak"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Toggle + Phone + CTA */}
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageToggle variant="light" />

          <a
            href={BUSINESS.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-xs font-medium tabular-nums text-charcoal/80 hover:text-oak-dark transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-oak-dark" aria-hidden="true" />
            <span>{BUSINESS.phoneShort}</span>
          </a>

          <Link
            href="/angebot"
            className="hidden sm:inline-flex items-center gap-1.5 bg-charcoal px-4 py-2.5 text-xs font-medium tracking-[0.04em] text-ivory transition-colors hover:bg-oak-dark"
          >
            <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? locale === "de"
                  ? "Menü schließen"
                  : "Close menu"
                : locale === "de"
                  ? "Menü öffnen"
                  : "Open menu"
            }
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal hover:border-charcoal cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-ivory border-t border-charcoal/12 overflow-y-auto"
          >
            <div className="flex flex-col justify-between min-h-full px-6 py-8">
              <nav className="flex flex-col divide-y divide-charcoal/10">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "py-4 font-serif text-3xl font-normal tracking-[-0.01em]",
                        active ? "text-oak-dark" : "text-charcoal"
                      )}
                    >
                      {t(item.label)}
                    </Link>
                  );
                })}
                <Link
                  href="/angebot"
                  className="py-4 font-serif text-3xl font-normal text-charcoal flex items-center justify-between"
                >
                  <span>{t({ de: "Angebot anfordern", en: "Request a Quote" })}</span>
                  <ArrowUpRight className="h-6 w-6 text-oak-dark" />
                </Link>
              </nav>

              <div className="mt-10 pt-6 border-t border-charcoal/15 space-y-3 text-sm text-charcoal/80">
                <p className="font-medium text-charcoal">{BUSINESS.name}</p>
                <p>
                  {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-charcoal tabular-nums"
                >
                  <Phone className="h-4 w-4 text-oak-dark" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
