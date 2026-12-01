import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocalBusinessJsonLd } from "@/components/seo/StructuredData";
import { BUSINESS } from "@/lib/business";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.websiteUrl),
  title: {
    default: "Dachdecker Bremen | Dagal Dachdeckerei — Erfahrung seit 1993 · 5,0 ★",
    template: "%s",
  },
  description:
    "Dagal Dachdeckerei in Bremen (Woltmershausen / Rablinghausen): Steildach, Dachreparatur, Flachdach, Dachdämmung, Trockenbau sowie Pflaster- & Zaunarbeiten. Seit 1993 · 5,0 Sterne aus 55 Google-Bewertungen.",
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/",
      en: "/?lang=en",
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: "en_GB",
    url: BUSINESS.websiteUrl,
    siteName: BUSINESS.name,
    title: "Dagal Dachdeckerei — Dachdecker in Bremen seit 1993",
    description:
      "Fachgerechte Dachdeckerei, Dachreparaturen, Flachdachabdichtung, Dachdämmung und Trockenbau in Bremen.",
    images: [
      {
        url: "/images/dagal/hero-roof-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "Dagal Dachdeckerei Bremen — Architektonisches Steildach mit Titanzink-Gauben",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased">
        <LocalBusinessJsonLd />
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-charcoal focus:text-ivory focus:px-4 focus:py-2 focus:text-sm"
          >
            Zum Hauptinhalt springen / Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
