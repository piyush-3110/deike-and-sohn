import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam protection
    if (typeof body.companyUrl === "string" && body.companyUrl.trim().length > 0) {
      return NextResponse.json({ ok: true, deliveryConfigured: false });
    }

    const errors: Record<string, string> = {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) errors.name = "Bitte geben Sie Ihren Namen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    }
    if (message.length < 10) {
      errors.message = "Bitte schreiben Sie eine kurze Nachricht (mind. 10 Zeichen).";
    }
    if (body.consent !== true) {
      errors.consent = "Bitte stimmen Sie der Datenverarbeitung gemäß Datenschutzerklärung zu.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const deliveryConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

    return NextResponse.json({
      ok: true,
      deliveryConfigured,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage." },
      { status: 400 }
    );
  }
}
