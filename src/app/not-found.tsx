import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-plaster px-5 py-24 text-center">
      <p className="font-mono text-xs text-moss">404</p>
      <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-pine">
        Seite nicht gefunden
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-muted">
        Die angeforderte Seite existiert nicht oder wurde verschoben. Kehren Sie zur Startseite von DEIKE &amp; SOHN GmbH zurück.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/de"
          className="inline-flex items-center gap-2 bg-pine px-6 py-3.5 text-sm font-medium text-plaster hover:bg-moss"
        >
          Zur Startseite (DE)
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/en"
          className="inline-flex items-center gap-2 border border-pine px-6 py-3.5 text-sm font-medium text-pine hover:bg-stone"
        >
          Go to Home (EN)
        </Link>
      </div>
    </div>
  );
}
