"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ExternalLink, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";

export function ContactClient() {
  const { t } = useLanguage();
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

  const directionsUrl =
    "https://www.openstreetmap.org/search?query=Arster+Heerstr.+42%2C+28279+Bremen";

  return (
    <div className="bg-ivory py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl pb-12 border-b border-charcoal/12">
          <h1 className="font-serif text-[clamp(2.6rem,5vw,4.6rem)] font-normal leading-[1.05] tracking-[-0.025em] text-charcoal">
            {t({ de: "Kontaktieren Sie uns", en: "Get in Touch" })}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-[1.75] text-charcoal/80">
            {t({
              de: "Bereit für einen neuen Boden? Schreiben Sie uns oder rufen Sie uns an — wir freuen uns, Sie zu einem kostenlosen Beratungsgespräch zu treffen und alle Ihre Fragen zu beantworten.",
              en: "Ready for a new floor? Write to us or call directly — we look forward to meeting you for a complimentary consultation and answering all your questions.",
            })}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <Phone className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "Telefon", en: "Telephone" })}
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 block font-serif text-2xl sm:text-3xl tabular-nums text-charcoal hover:text-oak-dark transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <Mail className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "E-Mail", en: "Email" })}
                  </p>
                  <a
                    href={BUSINESS.emailHref}
                    className="mt-1 block font-serif text-2xl sm:text-3xl text-charcoal hover:text-oak-dark transition-colors break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-charcoal/12 pb-6">
                <MapPin className="h-5 w-5 text-oak-dark shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
                    {t({ de: "Adresse", en: "Address" })}
                  </p>
                  <p className="font-serif text-2xl text-charcoal">{BUSINESS.name}</p>
                  <p className="text-sm text-charcoal/80">
                    {t({ de: "Inhaber", en: "Owner" })}: {BUSINESS.owner}
                  </p>
                  <p className="text-sm text-charcoal/80">
                    {BUSINESS.street}, {BUSINESS.postalCode} {BUSINESS.city}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-oak-dark hover:text-charcoal transition-colors"
                  >
                    <span>{t({ de: "Anfahrt auf Karte öffnen", en: "Open Directions on Map" })}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Owner-confirmation placeholder for opening hours */}
            <div className="bg-ivory-warm p-5 border-l-2 border-oak text-xs leading-relaxed text-charcoal/75">
              <p className="font-medium text-charcoal mb-1">
                {t({ de: "Beratung & Erreichbarkeit", en: "Consultations & Hours" })}
              </p>
              <p>
                {t({
                  de: "Persönliche Beratungstermine finden nach Vereinbarung statt. (Hinweis: Konkrete telefonische Geschäftszeiten werden nach Bestätigung durch den Inhaber ergänzt.)",
                  en: "Personal consultations take place by appointment. (Note: Specific telephone hours will be published once confirmed by the owner.)",
                })}
              </p>
            </div>

            <div className="bg-charcoal text-ivory p-7 space-y-4">
              <h2 className="font-serif text-2xl font-normal">
                {t({
                  de: "Konkretes Projekt geplant?",
                  en: "Planning a specific flooring project?",
                })}
              </h2>
              <p className="text-sm text-ivory/75 leading-relaxed">
                {t({
                  de: "Nutzen Sie unser strukturiertes 8-Schritte-Angebotsformular mit optionalem Foto-Upload.",
                  en: "Use our structured 8-step quotation form with optional photo upload.",
                })}
              </p>
              <Link
                href="/angebot"
                className="inline-flex items-center gap-2 bg-oak px-5 py-3 text-xs font-medium uppercase tracking-[0.06em] text-charcoal-deep hover:bg-ivory transition-colors"
              >
                <span>{t({ de: "Zum Angebotsformular", en: "Open Quotation Form" })}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Contact Form Column */}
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
                        de: "Ihre Nachricht wurde geprüft.",
                        en: "Your message has been validated.",
                      })}
                </h2>
                {!result.deliveryConfigured && (
                  <p className="text-sm leading-relaxed text-charcoal/80 border-l-2 border-oak bg-ivory p-4">
                    {t({
                      de: "Hinweis: Da der Live-E-Mail-Versand (SMTP) auf dieser Umgebung noch nicht konfiguriert ist, senden Sie Ihre Nachricht bitte direkt per E-Mail an office@frank-bloch.de oder rufen Sie uns an.",
                      en: "Note: Because live SMTP email delivery is not yet configured in this environment, please send your message directly to office@frank-bloch.de or call us.",
                    })}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent("Kontaktanfrage")}&body=${encodeURIComponent(`${message}\n\nName: ${name}\nTelefon: ${phone}\nE-Mail: ${email}`)}`}
                    className="inline-flex items-center gap-2 bg-charcoal px-5 py-3 text-sm font-medium text-ivory hover:bg-oak-dark"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{BUSINESS.email}</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 border border-charcoal/25 px-5 py-3 text-sm font-medium tabular-nums text-charcoal"
                  >
                    <Phone className="h-4 w-4 text-oak-dark" />
                    <span>{BUSINESS.phoneShort}</span>
                  </a>
                </div>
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
