import { NextResponse } from "next/server";
import { SERVICES } from "@/lib/business";

const VALID_SLUGS = new Set(SERVICES.map((s) => s.slug));

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam protection
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, deliveryConfigured: false });
    }

    const errors: Record<string, string> = {};

    const services = Array.isArray(body.services)
      ? body.services.filter((s: unknown) => typeof s === "string" && VALID_SLUGS.has(s))
      : [];
    if (services.length === 0) {
      errors.services = "Bitte wählen Sie mindestens eine Leistung aus.";
    }

    if (body.propertyType !== "private" && body.propertyType !== "commercial") {
      errors.propertyType = "Bitte wählen Sie Privat oder Gewerbe aus.";
    }

    const postalCode = typeof body.postalCode === "string" ? body.postalCode.trim() : "";
    if (postalCode.length < 3) {
      errors.postalCode = "Bitte geben Sie Ihren Standort oder Ihre Postleitzahl an.";
    }

    const areaSqm = typeof body.areaSqm === "string" ? body.areaSqm.trim() : "";
    if (!areaSqm) {
      errors.areaSqm = "Bitte geben Sie die ungefähre Fläche in m² an.";
    }

    const timeline = typeof body.timeline === "string" ? body.timeline.trim() : "";
    if (!timeline) {
      errors.timeline = "Bitte wählen Sie einen gewünschten Zeitrahmen.";
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (name.length < 2) {
      errors.name = "Bitte geben Sie Ihren Namen ein.";
    }

    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    }

    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    if (phone.length < 6) {
      errors.phone = "Bitte geben Sie eine gültige Telefonnummer ein.";
    }

    if (body.consent !== true) {
      errors.consent = "Bitte stimmen Sie der Datenschutzerklärung zu.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const deliveryConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

    return NextResponse.json({
      ok: true,
      deliveryConfigured,
      referenceId: `DD-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage. Bitte prüfen Sie Ihre Eingaben." },
      { status: 400 }
    );
  }
}
