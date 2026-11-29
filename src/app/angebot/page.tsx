import React, { Suspense } from "react";
import type { Metadata } from "next";
import { QuotePageShell } from "@/components/quote/QuotePageShell";

export const metadata: Metadata = {
  title: "Angebot anfordern | Bloch Bodenbeläge & Parkett Bremen",
  description:
    "Fordern Sie in 8 kurzen Schritten Ihr unverbindliches Angebot für Parkett, Dielen, Laminat, Linoleum, PVC, Teppichboden, Gummibeläge, Estrich oder Sonnenschutz in Bremen an.",
  alternates: {
    canonical: "/angebot",
  },
};

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
      <QuotePageShell />
    </Suspense>
  );
}
