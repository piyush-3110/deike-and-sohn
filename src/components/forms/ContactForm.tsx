"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";

export function ContactForm({ locale }: { locale: Locale }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    deliveryConfigured?: boolean;
    error?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = locale === "de" ? "Bitte geben Sie Ihren Namen an." : "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email =
        locale === "de" ? "Bitte geben Sie eine gültige E-Mail-Adresse an." : "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message =
        locale === "de"
          ? "Bitte schreiben Sie uns kurz Ihr Anliegen (mind. 10 Zeichen)."
          : "Please enter a brief message (at least 10 characters).";
    }
    if (!consent) {
      next.consent =
        locale === "de"
          ? "Bitte stimmen Sie der Datenschutzerklärung zu."
          : "Please accept the privacy policy.";
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          postalCode: postalCode.trim(),
          message: message.trim(),
          consent,
          website,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        else setResult({ ok: false, error: data.error || "Fehler beim Senden." });
      } else {
        setResult(data);
      }
    } catch {
      setResult({
        ok: false,
        error: locale === "de" ? "Verbindungsfehler. Bitte rufen Sie uns an." : "Connection error. Please call us.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="border border-moss bg-plaster p-7 space-y-3">
        <div className="flex items-center gap-2.5 text-moss">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <h3 className="font-serif text-xl font-medium text-pine">
            {locale === "de" ? "Nachricht erfolgreich geprüft." : "Message validated successfully."}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-ink">
          {result.deliveryConfigured
            ? locale === "de"
              ? "Vielen Dank. Wir melden uns schnellstmöglich bei Ihnen zurück."
              : "Thank you. We will get back to you promptly."
            : locale === "de"
              ? "Ihre Eingaben wurden erfolgreich geprüft. (Hinweis: In der Vorschau-Umgebung ist kein produktiver Mail-Server hinterlegt.)"
              : "Your message passed validation. (Note: no production mail server is configured in this preview environment.)"}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-rule bg-white p-6 sm:p-8 space-y-5">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input
          id="c-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {result?.error && (
        <div role="alert" className="flex items-center gap-2 border border-clinker bg-clinker/10 p-3.5 text-sm text-clinker-dark">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block text-sm font-medium text-pine mb-1.5">
            {locale === "de" ? "Name *" : "Name *"}
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
          />
          {errors.name && <p role="alert" className="mt-1 text-xs text-clinker">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-sm font-medium text-pine mb-1.5">
            {locale === "de" ? "E-Mail *" : "Email *"}
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
          />
          {errors.email && <p role="alert" className="mt-1 text-xs text-clinker">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="c-phone" className="block text-sm font-medium text-pine mb-1.5">
            {locale === "de" ? "Telefon (optional)" : "Telephone (optional)"}
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="c-plz" className="block text-sm font-medium text-pine mb-1.5">
            {locale === "de" ? "PLZ / Ort (optional)" : "Postal Code / Town (optional)"}
          </label>
          <input
            id="c-plz"
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-sm font-medium text-pine mb-1.5">
          {locale === "de" ? "Ihre Nachricht *" : "Your Message *"}
        </label>
        <textarea
          id="c-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
        />
        {errors.message && <p role="alert" className="mt-1 text-xs text-clinker">{errors.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-pine"
          />
          <span>
            {locale === "de" ? (
              <>
                Ich stimme der Verarbeitung meiner Daten gemäß{" "}
                <Link href={routePath("privacy", locale)} className="underline text-pine">
                  Datenschutzerklärung
                </Link>{" "}
                zu. *
              </>
            ) : (
              <>
                I agree to data processing under the{" "}
                <Link href={routePath("privacy", locale)} className="underline text-pine">
                  Privacy Policy
                </Link>
                . *
              </>
            )}
          </span>
        </label>
        {errors.consent && <p role="alert" className="mt-1 text-xs text-clinker">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 bg-pine px-6 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-moss disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {locale === "de" ? "Wird gesendet…" : "Sending…"}
          </>
        ) : (
          <>
            {locale === "de" ? "Nachricht senden" : "Send Message"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
