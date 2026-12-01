import { NextResponse } from "next/server";
import { SERVICES } from "@/lib/services";

const VALID_SERVICE_IDS = new Set(SERVICES.map((s) => s.id));
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let services: string[] = [];
    let postalCode = "";
    let name = "";
    let phone = "";
    let email = "";
    let consent = false;
    let website = "";
    let photoCount = 0;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      website = String(formData.get("website") || "").trim();
      if (website.length > 0) {
        return NextResponse.json({ ok: true, deliveryConfigured: false });
      }

      try {
        const parsed = JSON.parse(String(formData.get("services") || "[]"));
        if (Array.isArray(parsed)) {
          services = parsed.filter(
            (id): id is string => typeof id === "string" && VALID_SERVICE_IDS.has(id)
          );
        }
      } catch {
        services = [];
      }

      postalCode = String(formData.get("postalCode") || "").trim();
      name = String(formData.get("name") || "").trim();
      phone = String(formData.get("phone") || "").trim();
      email = String(formData.get("email") || "").trim();
      consent = String(formData.get("consent") || "") === "true";

      const uploaded = formData.getAll("photos");
      for (const entry of uploaded) {
        if (entry instanceof File && entry.size > 0) {
          if (entry.size > MAX_FILE_BYTES || (entry.type && !ALLOWED_MIME.has(entry.type))) {
            return NextResponse.json(
              { ok: false, errors: { files: "Ungültiger Dateityp oder Datei größer als 5 MB." } },
              { status: 400 }
            );
          }
          photoCount += 1;
        }
      }
    } else {
      const body = await request.json();
      website = typeof body.website === "string" ? body.website.trim() : "";
      if (website.length > 0) {
        return NextResponse.json({ ok: true, deliveryConfigured: false });
      }
      services = Array.isArray(body.services)
        ? body.services.filter((id: unknown): id is string => typeof id === "string" && VALID_SERVICE_IDS.has(id))
        : [];
      postalCode = typeof body.postalCode === "string" ? body.postalCode.trim() : "";
      name = typeof body.name === "string" ? body.name.trim() : "";
      phone = typeof body.phone === "string" ? body.phone.trim() : "";
      email = typeof body.email === "string" ? body.email.trim() : "";
      consent = body.consent === true;
    }

    const errors: Record<string, string> = {};
    if (services.length === 0) errors.services = "Bitte wählen Sie mindestens einen Dämmbereich aus.";
    if (postalCode.length < 4) errors.postalCode = "Bitte geben Sie PLZ und Ort an.";
    if (name.length < 2) errors.name = "Bitte geben Sie Ihren Namen an.";
    if (phone.length < 6) errors.phone = "Bitte geben Sie eine gültige Telefonnummer an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    }
    if (!consent) errors.consent = "Bitte stimmen Sie der Datenschutzerklärung zu.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const deliveryConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

    return NextResponse.json({
      ok: true,
      deliveryConfigured,
      photoCount,
      referenceId: `DS-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage. Bitte prüfen Sie Ihre Eingaben." },
      { status: 400 }
    );
  }
}
