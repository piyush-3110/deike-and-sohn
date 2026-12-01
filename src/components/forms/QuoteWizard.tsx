"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle2, Upload, X, AlertCircle, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { BUSINESS } from "@/lib/business";
import { pick, type Locale } from "@/lib/i18n/config";
import { routePath } from "@/lib/i18n/routes";

interface FormErrors {
  [key: string]: string;
}

export function QuoteWizard({
  locale,
  initialService,
}: {
  locale: Locale;
  initialService?: string;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : []
  );
  const [propertyType, setPropertyType] = useState<string>("efh");
  const [postalCode, setPostalCode] = useState("");
  const [street, setStreet] = useState("");
  const [buildingYear, setBuildingYear] = useState("");
  const [timeline, setTimeline] = useState("schnellstmoeglich");
  const [files, setFiles] = useState<File[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [availability, setAvailability] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    referenceId?: string;
    deliveryConfigured?: boolean;
    error?: string;
  } | null>(null);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, services: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files || []);
    const allowed = incoming.filter((f) => f.size <= 5 * 1024 * 1024);
    if (allowed.length < incoming.length) {
      setErrors((prev) => ({
        ...prev,
        files:
          locale === "de"
            ? "Dateien dürfen maximal 5 MB groß sein."
            : "Files must be 5 MB or smaller.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, files: "" }));
    }
    setFiles((prev) => [...prev, ...allowed].slice(0, 3));
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const validateStep1 = () => {
    if (selectedServices.length === 0) {
      setErrors({
        services:
          locale === "de"
            ? "Bitte wählen Sie mindestens einen gewünschten Dämmbereich aus."
            : "Please select at least one insulation service.",
      });
      return false;
    }
    setErrors({});
    return true;
  };

  const validateStep2 = () => {
    const next: FormErrors = {};
    if (postalCode.trim().length < 4) {
      next.postalCode =
        locale === "de"
          ? "Bitte geben Sie PLZ und Ort Ihres Gebäudes an."
          : "Please enter the postal code and town of your property.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = locale === "de" ? "Bitte geben Sie Ihren Namen an." : "Please enter your name.";
    }
    if (phone.trim().length < 6) {
      next.phone =
        locale === "de" ? "Bitte geben Sie eine gültige Telefonnummer an." : "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email =
        locale === "de" ? "Bitte geben Sie eine gültige E-Mail-Adresse an." : "Please enter a valid email address.";
    }
    if (!consent) {
      next.consent =
        locale === "de"
          ? "Bitte stimmen Sie der Verarbeitung gemäß Datenschutzerklärung zu."
          : "Please consent to processing according to our privacy policy.";
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const formData = new FormData();
      formData.append("services", JSON.stringify(selectedServices));
      formData.append("propertyType", propertyType);
      formData.append("postalCode", postalCode.trim());
      formData.append("street", street.trim());
      formData.append("buildingYear", buildingYear.trim());
      formData.append("timeline", timeline);
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("email", email.trim());
      formData.append("availability", availability.trim());
      formData.append("message", message.trim());
      formData.append("consent", String(consent));
      formData.append("website", website);
      formData.append("locale", locale);
      files.forEach((f) => formData.append("photos", f));

      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setResult({
            ok: false,
            error:
              data.error ||
              (locale === "de"
                ? "Die Anfrage konnte nicht verarbeitet werden. Bitte prüfen Sie Ihre Angaben."
                : "Could not process your request. Please check your entries."),
          });
        }
      } else {
        setResult(data);
      }
    } catch {
      setResult({
        ok: false,
        error:
          locale === "de"
            ? "Verbindungsfehler. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an."
            : "Connection error. Please try again or call us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="border border-moss bg-plaster p-8 sm:p-10 space-y-5">
        <div className="flex items-center gap-3 text-moss">
          <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-pine">
            {locale === "de"
              ? "Vielen Dank für Ihre Angebotsanfrage."
              : "Thank you for your quote request."}
          </h2>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-ink max-w-2xl">
          {result.deliveryConfigured
            ? locale === "de"
              ? "Ihre Angaben wurden erfolgreich an Dachsanierung DEIKE & SOHN GmbH übermittelt. Wir melden uns zeitnah zur Abstimmung Ihres kostenlosen Vor-Ort-Termins."
              : "Your details have been submitted to Dachsanierung DEIKE & SOHN GmbH. We will contact you promptly to arrange your free on-site inspection."
            : locale === "de"
              ? "Ihre Angaben wurden erfolgreich validiert (Hinweis: In dieser Vorschau-Umgebung ist noch kein produktiver E-Mail-Versandserver konfiguriert). Für eine sofortige Bearbeitung erreichen Sie uns direkt telefonisch oder per E-Mail."
              : "Your enquiry passed validation (Note: no production SMTP mail server is configured in this preview environment). For immediate assistance, please call or email us directly."}
        </p>

        {result.referenceId && (
          <p className="font-mono text-xs text-muted">
            {locale === "de" ? "Referenznummer:" : "Reference ID:"} {result.referenceId}
          </p>
        )}

        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={BUSINESS.contact.phoneHref}
            className="inline-flex items-center gap-2 bg-pine px-5 py-3 text-sm font-medium text-plaster hover:bg-moss"
          >
            {BUSINESS.contact.phoneDisplay}
          </a>
          <Link
            href={routePath("home", locale)}
            className="inline-flex items-center gap-2 border border-rule px-5 py-3 text-sm font-medium text-pine hover:bg-stone"
          >
            {locale === "de" ? "Zur Startseite" : "Back to Home"}
          </Link>
        </div>
      </div>
    );
  }

  const propertyTypes = [
    { value: "efh", label: { de: "Einfamilienhaus", en: "Detached House" } },
    { value: "dhh", label: { de: "Doppelhaushälfte / Reihenhaus", en: "Semi-Detached / Terraced" } },
    { value: "mfh", label: { de: "Mehrfamilienhaus", en: "Multi-Family Building" } },
    { value: "fertighaus", label: { de: "Fertighaus (z. B. OKAL)", en: "Prefab Home (e.g. OKAL)" } },
    { value: "gewerbe", label: { de: "Gewerbe / Hausverwaltung", en: "Commercial / Property Mgmt" } },
  ];

  const timelines = [
    { value: "schnellstmoeglich", label: { de: "Schnellstmöglich", en: "As soon as possible" } },
    { value: "6-monate", label: { de: "In den nächsten 6 Monaten", en: "Within 6 months" } },
    { value: "12-monate", label: { de: "In ca. 6–12 Monaten", en: "Within 6–12 months" } },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-rule bg-white p-6 sm:p-10">
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Step Indicator */}
      <div className="mb-8 flex items-center justify-between border-b border-rule pb-5 text-xs sm:text-sm">
        {[
          { num: 1 as const, label: { de: "1. Dämmbereich", en: "1. Scope" } },
          { num: 2 as const, label: { de: "2. Gebäude & Fotos", en: "2. Property & Photos" } },
          { num: 3 as const, label: { de: "3. Kontaktdaten", en: "3. Contact" } },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => {
              if (item.num < step) setStep(item.num);
            }}
            className={`font-medium transition-colors ${
              step === item.num
                ? "text-pine font-semibold underline underline-offset-8 decoration-2 decoration-moss"
                : step > item.num
                  ? "text-moss cursor-pointer"
                  : "text-muted cursor-default"
            }`}
          >
            {pick(item.label, locale)}
          </button>
        ))}
      </div>

      {result?.error && (
        <div role="alert" className="mb-6 flex items-start gap-2.5 border border-clinker bg-clinker/10 p-4 text-sm text-clinker-dark">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-8">
          <fieldset>
            <legend className="font-serif text-xl font-medium text-pine mb-3">
              {locale === "de"
                ? "Welche Bereiche möchten Sie dämmen oder sanieren lassen?"
                : "Which areas would you like to insulate or restore?"}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((service) => {
                const checked = selectedServices.includes(service.id);
                return (
                  <label
                    key={service.id}
                    className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                      checked
                        ? "border-pine bg-moss-light/60"
                        : "border-rule bg-plaster/40 hover:border-pine/50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service.id)}
                      className="mt-1 h-4 w-4 accent-pine"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-pine">
                        {pick(service.shortTitle, locale)}
                      </span>
                      <span className="block font-mono text-[11px] text-muted mt-0.5">
                        {service.wlgSpec}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.services && (
              <p role="alert" className="mt-2 text-xs font-medium text-clinker">
                {errors.services}
              </p>
            )}
          </fieldset>

          <fieldset>
            <legend className="font-serif text-xl font-medium text-pine mb-3">
              {locale === "de" ? "Gebäudetyp" : "Property Type"}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {propertyTypes.map((pt) => (
                <label
                  key={pt.value}
                  className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-3 text-sm transition-colors ${
                    propertyType === pt.value
                      ? "border-pine bg-pine text-plaster font-medium"
                      : "border-rule bg-plaster/40 text-ink hover:border-pine/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="propertyType"
                    value={pt.value}
                    checked={propertyType === pt.value}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="sr-only"
                  />
                  <span>{pick(pt.label, locale)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                if (validateStep1()) setStep(2);
              }}
              className="inline-flex items-center gap-2 bg-pine px-6 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-moss"
            >
              {locale === "de" ? "Weiter zu Gebäudedaten" : "Continue to Property Details"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="q-postal" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "PLZ und Wohnort *" : "Postal Code & Town *"}
              </label>
              <input
                id="q-postal"
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder={locale === "de" ? "z. B. 31275 Lehrte" : "e.g. 31275 Lehrte"}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
              {errors.postalCode && (
                <p role="alert" className="mt-1 text-xs font-medium text-clinker">
                  {errors.postalCode}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="q-street" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Straße & Hausnummer (optional)" : "Street & Number (optional)"}
              </label>
              <input
                id="q-street"
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder={locale === "de" ? "Für den Vor-Ort-Termin" : "For on-site visit"}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="q-year" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Ungefähres Baujahr des Hauses" : "Approx. Year Built"}
              </label>
              <input
                id="q-year"
                type="text"
                value={buildingYear}
                onChange={(e) => setBuildingYear(e.target.value)}
                placeholder={locale === "de" ? "z. B. 1968" : "e.g. 1968"}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="q-timeline" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Gewünschter Zeitraum" : "Preferred Timeframe"}
              </label>
              <select
                id="q-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              >
                {timelines.map((tl) => (
                  <option key={tl.value} value={tl.value}>
                    {pick(tl.label, locale)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Photo Upload */}
          <div>
            <label htmlFor="q-photos" className="block text-sm font-medium text-pine mb-1.5">
              {locale === "de"
                ? "Fotos von Fassade, Dachboden oder Dachschräge (optional, max. 3 Dateien à 5 MB)"
                : "Photos of facade, attic, or roof (optional, up to 3 files, 5 MB each)"}
            </label>
            <label
              htmlFor="q-photos"
              className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-rule bg-plaster/50 px-4 py-6 text-center transition-colors hover:border-pine hover:bg-stone/50"
            >
              <Upload className="h-5 w-5 text-muted mb-2" aria-hidden="true" />
              <span className="text-sm font-medium text-pine">
                {locale === "de" ? "Dateien auswählen (JPG, PNG, WebP, PDF)" : "Select files (JPG, PNG, WebP, PDF)"}
              </span>
              <input
                id="q-photos"
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {errors.files && (
              <p role="alert" className="mt-1 text-xs font-medium text-clinker">
                {errors.files}
              </p>
            )}
            {files.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {files.map((f, idx) => (
                  <li
                    key={`${f.name}-${idx}`}
                    className="flex items-center justify-between border border-rule bg-plaster px-3 py-2 text-xs text-ink"
                  >
                    <span className="truncate">{f.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="text-muted hover:text-clinker ml-2"
                      aria-label="Datei entfernen"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 border border-rule px-5 py-3 text-sm font-medium text-pine hover:bg-stone"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {locale === "de" ? "Zurück" : "Back"}
            </button>
            <button
              type="button"
              onClick={() => {
                if (validateStep2()) setStep(3);
              }}
              className="inline-flex items-center gap-2 bg-pine px-6 py-3.5 text-sm font-medium text-plaster hover:bg-moss"
            >
              {locale === "de" ? "Weiter zu Kontaktdaten" : "Continue to Contact"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="q-name" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Vollständiger Name *" : "Full Name *"}
              </label>
              <input
                id="q-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs font-medium text-clinker">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="q-phone" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Telefonnummer *" : "Telephone *"}
              </label>
              <input
                id="q-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs font-medium text-clinker">{errors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="q-email" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "E-Mail-Adresse *" : "Email Address *"}
              </label>
              <input
                id="q-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs font-medium text-clinker">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="q-avail" className="block text-sm font-medium text-pine mb-1.5">
                {locale === "de" ? "Wann sind Sie am besten erreichbar?" : "Best time to reach you?"}
              </label>
              <input
                id="q-avail"
                type="text"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder={locale === "de" ? "z. B. werktags ab 15 Uhr" : "e.g. weekdays after 3 PM"}
                className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="q-msg" className="block text-sm font-medium text-pine mb-1.5">
              {locale === "de" ? "Ihre Nachricht / Hinweise zum Objekt" : "Your message / property notes"}
            </label>
            <textarea
              id="q-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                locale === "de"
                  ? "Beschreiben Sie kurz Ihr Vorhaben oder stellen Sie uns Ihre Fragen…"
                  : "Briefly describe your project or any questions you have…"
              }
              className="w-full border border-rule bg-plaster/40 px-3.5 py-2.5 text-sm text-ink focus:border-pine focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="flex items-start gap-3 text-xs leading-relaxed text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-pine"
              />
              <span>
                {locale === "de" ? (
                  <>
                    Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung der Angebotsanfrage gemäß der{" "}
                    <Link href={routePath("privacy", locale)} className="underline text-pine hover:text-moss">
                      Datenschutzerklärung
                    </Link>{" "}
                    verarbeitet werden. *
                  </>
                ) : (
                  <>
                    I consent to my data being processed to handle this quote request in accordance with the{" "}
                    <Link href={routePath("privacy", locale)} className="underline text-pine hover:text-moss">
                      Privacy Policy
                    </Link>
                    . *
                  </>
                )}
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="mt-1 text-xs font-medium text-clinker">{errors.consent}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 border border-rule px-5 py-3 text-sm font-medium text-pine hover:bg-stone"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {locale === "de" ? "Zurück" : "Back"}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-pine px-7 py-3.5 text-sm font-medium text-plaster transition-colors hover:bg-moss disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {locale === "de" ? "Wird gesendet…" : "Submitting…"}
                </>
              ) : (
                <>
                  {locale === "de" ? "Kostenloses Angebot anfordern" : "Request Free Quote"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
