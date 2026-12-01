import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, deliveryConfigured: false });
    }

    const errors: Record<string, string> = {};
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const consent = body.consent === true;

    if (name.length < 2) errors.name = "Bitte geben Sie Ihren Namen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    }
    if (message.length < 10) {
      errors.message = "Bitte schreiben Sie uns kurz Ihr Anliegen (mind. 10 Zeichen).";
    }
    if (!consent) errors.consent = "Bitte stimmen Sie der Datenschutzerklärung zu.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const deliveryConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

    return NextResponse.json({
      ok: true,
      deliveryConfigured,
      referenceId: `DSC-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage. Bitte prüfen Sie Ihre Eingaben." },
      { status: 400 }
    );
  }
}
