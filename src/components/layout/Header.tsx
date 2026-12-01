"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";
import { LanguageToggle } from "./LanguageToggle";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const navItems = [
    { key: "blowIn" as const, label: { de: "Einblasdämmung", en: "Blow-In Insulation" } },
    { key: "materials" as const, label: { de: "Dämmstoffe", en: "Materials" } },
    { key: "about" as const, label: { de: "Über uns", en: "About" } },
    { key: "references" as const, label: { de: "Referenzen", en: "References" } },
    { key: "faq" as const, label: { de: "FAQ & Förderung", en: "FAQ & Funding" } },
    { key: "contact" as const, label: { de: "Kontakt", en: "Contact" } },
  ];

  const isServicesActive =
    pathname.startsWith("/de/leistungen") || pathname.startsWith("/en/services");

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-plaster/95 backdrop-blur-sm">
      {/* Subtle utility bar on desktop */}
      <div className="hidden lg:block border-b border-rule/70 bg-pine text-plaster">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-2 text-xs">
          <div className="flex items-center gap-6 text-plaster/85">
            <span>{BUSINESS.address.full}</span>
            <span aria-hidden="true" className="text-plaster/35">|</span>
            <span>{pick(BUSINESS.serviceRadius, locale)}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={BUSINESS.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-plaster hover:text-moss-light transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.contact.phoneDisplay}
            </a>
            <a
              href={BUSINESS.contact.emailHref}
              className="text-plaster/80 hover:text-plaster transition-colors"
            >
              {BUSINESS.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Brand Lockup */}
        <Link
          href={routePath("home", locale)}
          className="group flex items-center gap-3 focus-visible:outline-moss"
          aria-label="DEIKE & SOHN GmbH — Meine Dämmung"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-pine text-plaster">
            <svg viewBox="0 0 64 64" fill="none" className="h-7 w-7" aria-hidden="true">
              <path d="M12 31L32 14L52 31" stroke="#F5F3EE" strokeWidth="4" strokeLinecap="square" />
              <path d="M19 31V50H45V31" stroke="#F5F3EE" strokeWidth="3.5" strokeLinecap="square" />
              <rect x="26" y="34" width="12" height="16" fill="#4E733B" />
              <path d="M22 28L32 19.5L42 28" stroke="#A34E2E" strokeWidth="3" strokeLinecap="square" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-pine sm:text-xl">
              DEIKE &amp; SOHN
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase text-muted">
              {BUSINESS.brandName}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label={locale === "de" ? "Hauptnavigation" : "Primary navigation"}
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-ink"
        >
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 py-2 transition-colors ${
                isServicesActive ? "text-moss font-semibold" : "hover:text-moss"
              }`}
            >
              {locale === "de" ? "Leistungen" : "Services"}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-[540px]">
                <div className="border border-rule bg-plaster shadow-[0_20px_48px_-16px_rgba(19,42,34,0.18)] p-5">
                  <div className="grid grid-cols-2 gap-2">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        href={routePath(service.routeKey, locale)}
                        className="group block border border-transparent p-3 transition-colors hover:border-rule hover:bg-stone/70"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-pine group-hover:text-moss">
                            {pick(service.shortTitle, locale)}
                          </span>
                          <span className="font-mono text-[11px] text-muted">
                            {service.wlgSpec}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">
                          {pick(service.summary, locale)}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-rule pt-3">
                    <Link
                      href={routePath("services", locale)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-pine hover:text-moss"
                    >
                      {locale === "de" ? "Alle Leistungen im Überblick" : "View all services"}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="text-xs text-muted">
                      {locale === "de" ? "Auch für OKAL-Fertighäuser" : "Including OKAL prefab homes"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {navItems.map((item) => {
            const href = routePath(item.key, locale);
            const active = pathname === href;
            return (
              <Link
                key={item.key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`py-2 transition-colors ${
                  active ? "text-moss font-semibold" : "hover:text-moss"
                }`}
              >
                {pick(item.label, locale)}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageToggle locale={locale} />
          </div>

          <Link
            href={routePath("quote", locale)}
            className="hidden md:inline-flex items-center gap-2 bg-pine px-4 py-2.5 text-sm font-medium text-plaster transition-colors hover:bg-moss"
          >
            {locale === "de" ? "Kostenloses Angebot" : "Free Quote"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={BUSINESS.contact.phoneHref}
            className="inline-flex lg:hidden items-center justify-center border border-rule p-2.5 text-pine hover:bg-stone"
            aria-label={locale === "de" ? "Anrufen" : "Call us"}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden items-center justify-center border border-rule p-2.5 text-pine hover:bg-stone"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-rule bg-plaster px-5 py-6 sm:px-8 max-h-[82vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-5 border-b border-rule">
            <span className="text-xs font-medium text-muted">
              {locale === "de" ? "Sprache / Language" : "Language / Sprache"}
            </span>
            <LanguageToggle locale={locale} />
          </div>

          <div className="py-5 border-b border-rule">
            <div className="flex items-center justify-between mb-3">
              <Link
                href={routePath("services", locale)}
                className="font-serif text-lg font-medium text-pine"
              >
                {locale === "de" ? "Leistungen" : "Services"}
              </Link>
              <Link
                href={routePath("services", locale)}
                className="text-xs font-medium text-moss"
              >
                {locale === "de" ? "Übersicht" : "Overview"}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={routePath(service.routeKey, locale)}
                  className="flex items-center justify-between border border-rule bg-stone/50 px-3.5 py-2.5 text-sm font-medium text-pine hover:bg-stone"
                >
                  <span>{pick(service.shortTitle, locale)}</span>
                  <span className="font-mono text-[11px] text-muted">{service.wlgSpec}</span>
                </Link>
              ))}
            </div>
          </div>

          <nav className="flex flex-col py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={routePath(item.key, locale)}
                className="py-2.5 text-base font-medium text-pine hover:text-moss"
              >
                {pick(item.label, locale)}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-rule flex flex-col gap-3">
            <Link
              href={routePath("quote", locale)}
              className="inline-flex items-center justify-center gap-2 bg-pine px-5 py-3.5 text-sm font-medium text-plaster hover:bg-moss"
            >
              {locale === "de" ? "Kostenloses Angebot anfordern" : "Request a Free Quote"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-pine px-5 py-3 text-sm font-medium text-pine tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
