"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, ExternalLink, Loader2, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";

export function ContactClient() {
  const { t, locale } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyUrl, setCompanyUrl] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ deliveryConfigured: boolean } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError(t({ de: "Bitte geben Sie Ihren Namen ein.", en: "Please enter your name." }));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        t({
          de: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
          en: "Please enter a valid email address.",
        })
      );
      return;
    }
    if (message.trim().length < 10) {
      setError(
        t({
          de: "Bitte schreiben Sie eine kurze Nachricht (mindestens 10 Zeichen).",
          en: "Please enter a brief message (at least 10 characters).",
        })
      );
      return;
    }
    if (!consent) {
      setError(
        t({
          de: "Bitte stimmen Sie der Datenschutzerklärung zu.",
          en: "Please agree to the privacy policy.",
        })
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message, consent, companyUrl }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          t({
            de: "Bitte prüfen Sie Ihre Eingaben und versuchen Sie es erneut.",
            en: "Please check your inputs and try again.",
          })
        );
        return;
      }
      setResult({ deliveryConfigured: Boolean(data.deliveryConfigured) });
    } catch {
      setError(
        t({
          de: "Verbindungsfehler. Bitte rufen Sie uns direkt an.",
          en: "Connection error. Please call us directly.",
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl pb-12 border-b border-charcoal/12">
          <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
            {t({ de: "Kontakt", en: "Contact" })}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-[1.75] text-charcoal/80">
            {t({
              de: "Sprechen Sie direkt mit Klevis Shehu über Ihr Fliesen-, Bad- oder Natursteinprojekt in Bremen-Burglesum und Umgebung.",
              en: "Speak directly with Klevis Shehu about your tiling, bathroom, or natural stone project in Bremen-Burglesum and surrounding areas.",
            })}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <Phone className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "Telefon (Mobil / Direkt)", en: "Telephone (Mobile / Direct)" })}
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="block font-serif text-2xl sm:text-3xl tabular-nums text-charcoal hover:text-oak-dark transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <p className="text-xs text-charcoal/65 tabular-nums">
                    {t({ de: "Festnetz (Verzeichnis):", en: "Landline (directory):" })}{" "}
                    <a href={BUSINESS.landlineHref} className="underline hover:text-charcoal">
                      {BUSINESS.landlineDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <MapPin className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "Standort", en: "Location" })}
                  </p>
                  <p className="font-serif text-2xl text-charcoal">{BUSINESS.name}</p>
                  <p className="text-sm text-charcoal/80">{BUSINESS.street}</p>
                  <p className="text-sm text-charcoal/80">
                    {BUSINESS.postalCode} {BUSINESS.district}
                  </p>
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-oak-dark hover:text-charcoal transition-colors"
                  >
                    <span>{t({ de: "Route in Google Maps öffnen", en: "Open Directions in Google Maps" })}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <Clock className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "Erreichbarkeit", en: "Opening Hours" })}
                  </p>
                  <p className="text-sm font-medium text-charcoal">
                    {locale === "de" ? BUSINESS.openingHours.de : BUSINESS.openingHours.en}
                  </p>
                  <p className="text-xs text-charcoal/60">
                    {locale === "de" ? BUSINESS.openingHours.noteDe : BUSINESS.openingHours.noteEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-ivory-warm p-6 border-l-2 border-oak space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-charcoal">
                <Star className="h-4 w-4 fill-oak text-oak" />
                <span className="tabular-nums">
                  {BUSINESS.googleRating} / 5 ({BUSINESS.googleReviewCount}{" "}
                  {t({ de: "Google-Bewertungen", en: "Google reviews" })})
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium uppercase tracking-[0.1em]">
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal hover:text-oak-dark underline"
                >
                  {t({ de: "Google-Profil", en: "Google Profile" })}
                </a>
                <a
                  href={BUSINESS.googleWriteReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-oak-dark hover:text-charcoal underline"
                >
                  {t({ de: "Bewerten Sie uns auf Google", en: "Leave us a Google review" })}
                </a>
              </div>
            </div>

            <div className="bg-charcoal text-ivory p-7 space-y-4">
              <h2 className="font-serif text-2xl font-normal">
                {t({
                  de: "Detailliertes Angebot anfordern?",
                  en: "Need a detailed quotation?",
                })}
              </h2>
              <p className="text-sm text-ivory/75 leading-relaxed">
                {t({
                  de: "Nutzen Sie unser 8-Schritte-Angebotsformular mit Flächenangabe und optionalem Foto-Upload.",
                  en: "Use our structured 8-step quotation form with area estimate and optional photo upload.",
                })}
              </p>
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-oak px-5 py-3 text-xs font-medium uppercase tracking-[0.06em] text-white hover:bg-ivory hover:text-charcoal-deep transition-colors"
              >
                <span>{t({ de: "Zum Angebotsformular", en: "Open Quotation Form" })}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white border border-charcoal/12 p-6 sm:p-10">
            {result ? (
              <div className="space-y-5 py-4">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-charcoal text-oak">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-3xl text-charcoal">
                  {result.deliveryConfigured
                    ? t({ de: "Nachricht erhalten!", en: "Message received!" })
                    : t({
                        de: "Ihre Nachricht wurde erfolgreich geprüft.",
                        en: "Your message passed validation.",
                      })}
                </h2>
                {!result.deliveryConfigured && (
                  <p className="text-sm leading-relaxed text-charcoal/80 border-l-2 border-oak bg-ivory p-4">
                    {t({
                      de: "Hinweis: Der automatische E-Mail-Versand (SMTP) sowie die offizielle Geschäfts-E-Mail-Adresse werden vor dem Livegang mit Klevis Shehu eingerichtet. Bis dahin erreichen Sie den Betrieb direkt telefonisch unter +49 176 64850008.",
                      en: "Note: Automated SMTP email delivery and the official business email address will be configured with Klevis Shehu prior to launch. In the meantime, please call +49 176 64850008 directly.",
                    })}
                  </p>
                )}
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium tabular-nums text-ivory hover:bg-oak-dark"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-3xl text-charcoal">
                  {t({ de: "Nachricht senden", en: "Send a Message" })}
                </h2>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-url">URL</label>
                  <input
                    id="contact-url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyUrl}
                    onChange={(e) => setCompanyUrl(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                      {t({ de: "Name *", en: "Name *" })}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                      {t({ de: "E-Mail *", en: "Email *" })}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                      {t({ de: "Telefon (optional)", en: "Phone (optional)" })}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base tabular-nums text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-msg" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                      {t({ de: "Ihre Nachricht *", en: "Your Message *" })}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-charcoal"
                  />
                  <span>
                    {t({
                      de: "Ich stimme der Verarbeitung meiner Angaben gemäß der ",
                      en: "I agree to the processing of my details in accordance with the ",
                    })}
                    <Link href="/datenschutz" className="underline text-charcoal hover:text-oak-dark">
                      {t({ de: "Datenschutzerklärung", en: "Privacy Policy" })}
                    </Link>
                    {t({ de: " zu.", en: "." })}
                  </span>
                </label>

                {error && (
                  <div role="alert" className="border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{t({ de: "Nachricht absenden", en: "Send Message" })}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
