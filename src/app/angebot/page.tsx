import React, { Suspense } from "react";
import type { Metadata } from "next";
import { QuotePageShell } from "@/components/quote/QuotePageShell";

export const metadata: Metadata = {
  title: "Angebot anfordern | Klevis Shehu Fliesenfachbetrieb Bremen",
  description:
    "Fordern Sie Ihr unverbindliches Angebot für Fliesenarbeiten, Badsanierung, Naturstein, Bodenarbeiten, Estrich oder Fugenarbeiten in Bremen an.",
  alternates: { canonical: "/angebot" },
};

export default function QuotePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
      <QuotePageShell />
    </Suspense>
  );
}
