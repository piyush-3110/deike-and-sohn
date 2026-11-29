"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Mail,
  Phone,
  Upload,
  X,
} from "lucide-react";
import { BUSINESS, SERVICES } from "@/lib/business";
import { useLanguage } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 8;

const TIMELINE_OPTIONS = [
  { id: "asap", label: { de: "So bald wie möglich", en: "As soon as possible" } },
  { id: "1-2-months", label: { de: "In 1–2 Monaten", en: "In 1–2 months" } },
  { id: "3-6-months", label: { de: "In 3–6 Monaten", en: "In 3–6 months" } },
  { id: "flexible", label: { de: "Flexibel / noch in Planung", en: "Flexible / still planning" } },
];

export function QuoteWizardClient() {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [propertyType, setPropertyType] = useState<"private" | "commercial" | "">("");
  const [postalCode, setPostalCode] = useState("");
  const [areaSqm, setAreaSqm] = useState("");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<{ name: string; size: number }[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [stepError, setStepError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId?: string;
    deliveryConfigured: boolean;
  } | null>(null);

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected && SERVICES.some((s) => s.slug === preselected)) {
      setServices((prev) => (prev.includes(preselected) ? prev : [...prev, preselected]));
    }
  }, [searchParams]);

  const toggleService = (slug: string) => {
    setStepError("");
    setServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStepError("");
    const fileList = e.target.files;
    if (!fileList) return;
    const next: { name: string; size: number }[] = [];
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith("image/")) {
        setStepError(
          locale === "de"
            ? "Bitte laden Sie ausschließlich Bilddateien (JPG, PNG, WEBP) hoch."
            : "Please upload image files only (JPG, PNG, WEBP)."
        );
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setStepError(
          locale === "de"
            ? "Einzelne Dateien dürfen maximal 10 MB groß sein."
            : "Individual files must not exceed 10 MB."
        );
        continue;
      }
      next.push({ name: file.name, size: file.size });
    }
    setPhotos((prev) => [...prev, ...next].slice(0, 5));
  };

  const validateCurrentStep = (): boolean => {
    setStepError("");
    if (step === 1 && services.length === 0) {
      setStepError(
        t({
          de: "Bitte wählen Sie mindestens eine gewünschte Bodenarbeit aus.",
          en: "Please select at least one flooring service.",
        })
      );
      return false;
    }
    if (step === 2 && !propertyType) {
      setStepError(
        t({
          de: "Bitte wählen Sie aus, ob es sich um ein privates oder gewerbliches Objekt handelt.",
          en: "Please choose whether this is a private or commercial property.",
        })
      );
      return false;
    }
    if (step === 3 && postalCode.trim().length < 3) {
      setStepError(
        t({
          de: "Bitte geben Sie Ihren Projektstandort oder Ihre Postleitzahl an.",
          en: "Please enter your project location or postal code.",
        })
      );
      return false;
    }
    if (step === 4 && areaSqm.trim().length === 0) {
      setStepError(
        t({
          de: "Bitte geben Sie die ungefähre Fläche in Quadratmetern an.",
          en: "Please provide the approximate area in square meters.",
        })
      );
      return false;
    }
    if (step === 5 && !timeline) {
      setStepError(
        t({
          de: "Bitte wählen Sie den gewünschten Projektbeginn aus.",
          en: "Please select your preferred project timeframe.",
        })
      );
      return false;
    }
    if (step === 8) {
      if (name.trim().length < 2) {
        setStepError(t({ de: "Bitte geben Sie Ihren Namen ein.", en: "Please enter your name." }));
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setStepError(
          t({
            de: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
            en: "Please enter a valid email address.",
          })
        );
        return false;
      }
      if (phone.trim().length < 6) {
        setStepError(
          t({
            de: "Bitte geben Sie eine gültige Telefonnummer ein.",
            en: "Please enter a valid telephone number.",
          })
        );
        return false;
      }
      if (!consent) {
        setStepError(
          t({
            de: "Bitte bestätigen Sie die Kenntnisnahme der Datenschutzerklärung.",
            en: "Please confirm you have read the privacy policy.",
          })
        );
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleBack = () => {
    setStepError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setSubmitting(true);
    setStepError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          services,
          propertyType,
          postalCode,
          areaSqm,
          timeline,
          description,
          photoNames: photos.map((p) => p.name),
          name,
          email,
          phone,
          consent,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        const firstErr = data.errors ? Object.values(data.errors)[0] : data.error;
        setStepError(
          typeof firstErr === "string"
            ? firstErr
            : t({
                de: "Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.",
                en: "Please review your details and try again.",
              })
        );
        return;
      }
      setSubmittedResult({
        referenceId: data.referenceId,
        deliveryConfigured: Boolean(data.deliveryConfigured),
      });
    } catch {
      setStepError(
        t({
          de: "Verbindungsfehler. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an.",
          en: "Connection error. Please try again or call us directly.",
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServiceNames = services
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter(Boolean)
    .map((s) => t(s!.name))
    .join(", ");

  const mailtoBody = encodeURIComponent(
    `Anfrage über bloch-boden.de\nLeistungen: ${selectedServiceNames}\nObjekt: ${propertyType}\nStandort/PLZ: ${postalCode}\nFläche: ${areaSqm} m²\nZeitraum: ${timeline}\nBeschreibung: ${description}\nName: ${name}\nTelefon: ${phone}\nE-Mail: ${email}`
  );

  if (submittedResult) {
    return (
      <div className="bg-white border border-charcoal/12 p-8 sm:p-12 space-y-6">
        <div className="inline-flex h-12 w-12 items-center justify-center bg-charcoal text-oak">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
          {submittedResult.deliveryConfigured
            ? t({
                de: "Vielen Dank für Ihre Angebotsanfrage.",
                en: "Thank you for your quotation request.",
              })
            : t({
                de: "Ihre Anfrage wurde vollständig geprüft.",
                en: "Your quotation request has been validated.",
              })}
        </h2>
        {submittedResult.referenceId && (
          <p className="text-xs uppercase tracking-[0.14em] text-oak-dark tabular-nums">
            {t({ de: "Referenznummer", en: "Reference ID" })}: {submittedResult.referenceId}
          </p>
        )}

        {!submittedResult.deliveryConfigured ? (
          <div className="border-l-2 border-oak bg-ivory p-5 text-sm leading-relaxed text-charcoal/85 space-y-2">
            <p className="font-medium text-charcoal">
              {t({
                de: "Hinweis zum E-Mail-Versand (noch nicht live geschaltet):",
                en: "Notice regarding email delivery (not yet live-configured):",
              })}
            </p>
            <p>
              {t({
                de: "Ihre Eingaben wurden serverseitig erfolgreich validiert. Da die SMTP-E-Mail-Anbindung auf dieser Entwicklungsumgebung noch nicht mit Zugangsdaten hinterlegt ist, wurde noch keine E-Mail automatisch versendet. Sie können Ihre Angaben jetzt mit einem Klick per E-Mail an Frank Bloch senden oder direkt anrufen:",
                en: "Your inputs passed server-side validation. Because SMTP credentials are not yet configured in this environment, no automated email has been dispatched yet. You can forward your summary to Frank Bloch in one click or call directly:",
              })}
            </p>
          </div>
        ) : (
          <p className="text-base text-charcoal/80 leading-relaxed">
            {t({
              de: "Wir melden uns zeitnah persönlich bei Ihnen, um Ihr Vorhaben zu besprechen.",
              en: "We will contact you personally shortly to discuss your flooring project.",
            })}
          </p>
        )}

        <div className="flex flex-wrap gap-3.5 pt-2">
          <a
            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent("Angebotsanfrage Bodenarbeiten")}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>{t({ de: "Anfrage per E-Mail senden", en: "Send summary via Email" })}</span>
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 border border-charcoal/25 px-6 py-3.5 text-sm font-medium tabular-nums text-charcoal hover:border-charcoal transition-colors"
          >
            <Phone className="h-4 w-4 text-oak-dark" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-charcoal/12 p-6 sm:p-10 lg:p-12"
    >
      {/* Honeypot field hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Progress Header */}
      <div className="pb-6 mb-8 border-b border-charcoal/12">
        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em] text-charcoal/65 tabular-nums">
          <span>
            {t({ de: `Schritt ${step} von ${TOTAL_STEPS}`, en: `Step ${step} of ${TOTAL_STEPS}` })}
          </span>
          <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <div className="mt-3 h-1 w-full bg-ivory-warm overflow-hidden">
          <motion.div
            className="h-full bg-oak"
            initial={false}
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="min-h-[260px]"
        >
          {/* STEP 1 */}
          {step === 1 && (
            <fieldset className="space-y-5">
              <legend className="font-serif text-2xl sm:text-3xl text-charcoal">
                {t({
                  de: "Welche Bodenarbeiten benötigen Sie?",
                  en: "Which flooring services do you require?",
                })}
              </legend>
              <p className="text-sm text-charcoal/70">
                {t({
                  de: "Mehrfachauswahl möglich — wählen Sie alle relevanten Leistungen.",
                  en: "Multiple selections possible — choose all relevant services.",
                })}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                {SERVICES.map((service) => {
                  const selected = services.includes(service.slug);
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => toggleService(service.slug)}
                      aria-pressed={selected}
                      className={cn(
                        "flex items-center justify-between gap-3 px-4 py-3.5 border text-left text-sm font-medium transition-colors cursor-pointer",
                        selected
                          ? "bg-charcoal text-ivory border-charcoal"
                          : "bg-ivory/40 text-charcoal border-charcoal/18 hover:border-charcoal"
                      )}
                    >
                      <span>{t(service.name)}</span>
                      {selected && <Check className="h-4 w-4 text-oak shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <fieldset className="space-y-5">
              <legend className="font-serif text-2xl sm:text-3xl text-charcoal">
                {t({
                  de: "Privates oder gewerbliches Objekt?",
                  en: "Private residential or commercial property?",
                })}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    id: "private" as const,
                    title: { de: "Privates Objekt", en: "Private Residence" },
                    desc: {
                      de: "Wohnung, Einfamilienhaus, Altbau oder Neubau",
                      en: "Apartment, house, renovation, or new build",
                    },
                  },
                  {
                    id: "commercial" as const,
                    title: { de: "Gewerbliches Objekt", en: "Commercial Property" },
                    desc: {
                      de: "Büro, Praxis, Ladenfläche, Gastronomie oder öffentliches Gebäude",
                      en: "Office, practice, retail, hospitality, or public venue",
                    },
                  },
                ].map((opt) => {
                  const active = propertyType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPropertyType(opt.id);
                        setStepError("");
                      }}
                      aria-pressed={active}
                      className={cn(
                        "p-6 border text-left transition-colors cursor-pointer space-y-2",
                        active
                          ? "bg-charcoal text-ivory border-charcoal"
                          : "bg-ivory/40 text-charcoal border-charcoal/18 hover:border-charcoal"
                      )}
                    >
                      <p className="font-serif text-2xl">{t(opt.title)}</p>
                      <p className={cn("text-xs", active ? "text-ivory/75" : "text-charcoal/65")}>
                        {t(opt.desc)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <label
                htmlFor="quote-postal"
                className="block font-serif text-2xl sm:text-3xl text-charcoal"
              >
                {t({
                  de: "Projektstandort / Postleitzahl",
                  en: "Project location / postal code",
                })}
              </label>
              <p className="text-sm text-charcoal/70">
                {t({
                  de: "Wir sind für Sie in Bremen und umzu im Einsatz.",
                  en: "We serve Bremen and surrounding areas.",
                })}
              </p>
              <input
                id="quote-postal"
                type="text"
                value={postalCode}
                onChange={(e) => {
                  setPostalCode(e.target.value);
                  setStepError("");
                }}
                placeholder={t({ de: "z. B. 28279 Bremen", en: "e.g. 28279 Bremen" })}
                className="w-full max-w-md border border-charcoal/25 bg-ivory/30 px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/45 focus:border-charcoal focus:outline-none"
              />
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-5">
              <label
                htmlFor="quote-area"
                className="block font-serif text-2xl sm:text-3xl text-charcoal"
              >
                {t({
                  de: "Ungefähre Fläche in Quadratmetern",
                  en: "Approximate floor area in square meters",
                })}
              </label>
              <p className="text-sm text-charcoal/70">
                {t({
                  de: "Eine grobe Einschätzung genügt — das exakte Aufmaß nehmen wir persönlich vor Ort.",
                  en: "A rough estimate is sufficient — we take exact measurements personally on site.",
                })}
              </p>
              <div className="relative max-w-md">
                <input
                  id="quote-area"
                  type="text"
                  inputMode="decimal"
                  value={areaSqm}
                  onChange={(e) => {
                    setAreaSqm(e.target.value);
                    setStepError("");
                  }}
                  placeholder={t({ de: "z. B. 45", en: "e.g. 45" })}
                  className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3.5 pr-14 text-base tabular-nums text-charcoal placeholder:text-charcoal/45 focus:border-charcoal focus:outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-charcoal/60">
                  m²
                </span>
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <fieldset className="space-y-5">
              <legend className="font-serif text-2xl sm:text-3xl text-charcoal">
                {t({
                  de: "Wann soll das Projekt beginnen?",
                  en: "When would you like the project to start?",
                })}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {TIMELINE_OPTIONS.map((opt) => {
                  const active = timeline === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTimeline(opt.id);
                        setStepError("");
                      }}
                      aria-pressed={active}
                      className={cn(
                        "px-5 py-4 border text-left text-sm font-medium transition-colors cursor-pointer flex items-center justify-between",
                        active
                          ? "bg-charcoal text-ivory border-charcoal"
                          : "bg-ivory/40 text-charcoal border-charcoal/18 hover:border-charcoal"
                      )}
                    >
                      <span>{t(opt.label)}</span>
                      {active && <Check className="h-4 w-4 text-oak" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* STEP 6 */}
          {step === 6 && (
            <div className="space-y-5">
              <label
                htmlFor="quote-desc"
                className="block font-serif text-2xl sm:text-3xl text-charcoal"
              >
                {t({
                  de: "Projektbeschreibung",
                  en: "Project description",
                })}
              </label>
              <p className="text-sm text-charcoal/70">
                {t({
                  de: "Optional: Gibt es Besonderheiten wie Altbelag-Entfernung, Fußbodenheizung, Treppenstufen oder Wunschmaterialien?",
                  en: "Optional: Any details such as old floor removal, underfloor heating, staircases, or preferred materials?",
                })}
              </p>
              <textarea
                id="quote-desc"
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t({
                  de: "Beschreiben Sie kurz Ihre Räume und Vorstellungen...",
                  en: "Briefly describe your rooms and requirements...",
                })}
                className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3.5 text-base text-charcoal placeholder:text-charcoal/45 focus:border-charcoal focus:outline-none"
              />
            </div>
          )}

          {/* STEP 7 */}
          {step === 7 && (
            <div className="space-y-5">
              <p className="font-serif text-2xl sm:text-3xl text-charcoal">
                {t({
                  de: "Optionaler Foto-Upload",
                  en: "Optional photo upload",
                })}
              </p>
              <p className="text-sm text-charcoal/70">
                {t({
                  de: "Fotos der aktuellen Räume oder des Untergrunds helfen bei der ersten Einschätzung (max. 5 Bilder, je bis 10 MB).",
                  en: "Photos of the current rooms or subfloor help us assess your project (up to 5 images, max 10 MB each).",
                })}
              </p>
              <label className="flex flex-col items-center justify-center border border-dashed border-charcoal/30 bg-ivory/40 px-6 py-10 text-center cursor-pointer hover:border-oak-dark transition-colors">
                <Upload className="h-6 w-6 text-oak-dark mb-2.5" aria-hidden="true" />
                <span className="text-sm font-medium text-charcoal">
                  {t({ de: "Bilder auswählen", en: "Select images" })}
                </span>
                <span className="mt-1 text-xs text-charcoal/60">JPG, PNG, WEBP</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>

              {photos.length > 0 && (
                <ul className="space-y-2">
                  {photos.map((file, idx) => (
                    <li
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between border border-charcoal/12 px-4 py-2.5 text-sm"
                    >
                      <span className="truncate">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                        aria-label={t({ de: "Entfernen", en: "Remove" })}
                        className="text-charcoal/60 hover:text-charcoal cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* STEP 8 */}
          {step === 8 && (
            <div className="space-y-5">
              <p className="font-serif text-2xl sm:text-3xl text-charcoal">
                {t({
                  de: "Ihre Kontaktdaten",
                  en: "Your contact details",
                })}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="quote-name" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                    {t({ de: "Name *", en: "Full Name *" })}
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setStepError("");
                    }}
                    className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                    {t({ de: "E-Mail *", en: "Email *" })}
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setStepError("");
                    }}
                    className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-medium uppercase tracking-[0.1em] text-charcoal/75 mb-1.5">
                    {t({ de: "Telefonnummer *", en: "Telephone *" })}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setStepError("");
                    }}
                    className="w-full border border-charcoal/25 bg-ivory/30 px-4 py-3 text-base tabular-nums text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 pt-2 text-xs leading-relaxed text-charcoal/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setStepError("");
                  }}
                  className="mt-1 h-4 w-4 accent-charcoal"
                />
                <span>
                  {t({
                    de: "Ich habe die ",
                    en: "I have read the ",
                  })}
                  <Link href="/datenschutz" className="underline text-charcoal hover:text-oak-dark">
                    {t({ de: "Datenschutzerklärung", en: "Privacy Policy" })}
                  </Link>
                  {t({
                    de: " zur Kenntnis genommen und bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Angebotsanfrage gemäß DSGVO verarbeitet werden.",
                    en: " and agree that my details may be processed in accordance with GDPR to handle my quotation request.",
                  })}
                </span>
              </label>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Validation Error */}
      {stepError && (
        <div
          role="alert"
          className="mt-5 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {stepError}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-8 pt-6 border-t border-charcoal/12 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 1 || submitting}
          className={cn(
            "inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-charcoal/25 text-charcoal transition-colors",
            step === 1 ? "opacity-40 cursor-not-allowed" : "hover:border-charcoal cursor-pointer"
          )}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t({ de: "Zurück", en: "Back" })}</span>
        </button>

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors cursor-pointer"
          >
            <span>{t({ de: "Weiter", en: "Continue" })}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-charcoal px-7 py-3 text-sm font-medium text-ivory hover:bg-oak-dark transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>
              {submitting
                ? t({ de: "Wird geprüft...", en: "Validating..." })
                : t({ de: "Anfrage absenden", en: "Submit Request" })}
            </span>
          </button>
        )}
      </div>
    </form>
  );
}
