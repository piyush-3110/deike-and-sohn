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
    default: "Bodenleger Bremen | Bloch Bodenbeläge & Parkett — Über 35 Jahre Erfahrung",
    template: "%s",
  },
  description:
    "Bloch Bodenbeläge & Parkett in Bremen: Über 35 Jahre Erfahrung in Parkett, Dielenböden, Laminat, Teppichboden, Linoleum, PVC, Gummibelägen, Estricharbeiten und Sonnenschutz.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: "en_GB",
    url: BUSINESS.websiteUrl,
    siteName: BUSINESS.name,
    title: "Bloch Bodenbeläge & Parkett — Bodenleger in Bremen",
    description:
      "Fachgerechte Bodenverlegung in Bremen und umzu: Parkett, Dielenböden, Laminat, Linoleum, PVC, Teppichboden, Gummibeläge, Estrich und Sonnenschutz.",
    images: [
      {
        url: "/images/hero-oak-parquet.jpg",
        width: 1600,
        height: 900,
        alt: "Bloch Bodenbeläge & Parkett — Eichenparkett in Bremen",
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
