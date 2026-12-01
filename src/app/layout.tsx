import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.websiteUrl),
  title: {
    default: "Einblasdämmung Hannover & Lehrte | DEIKE & SOHN GmbH — Meine Dämmung",
    template: "%s",
  },
  description:
    "Dachsanierung DEIKE & SOHN GmbH (Meine Dämmung) in Lehrte / Ahlten: Nachträgliche Einblasdämmung, Kerndämmung, Dachboden-, Dachschrägen- & Kniestockdämmung sowie Dachpfannen-Verstrichsanierung im Raum Hannover.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: "en_GB",
    siteName: `${BUSINESS.legalName} — ${BUSINESS.brandName}`,
    images: [
      {
        url: "/images/deike/hero-clinker-house.jpg",
        width: 1600,
        height: 900,
        alt: "Norddeutsches Klinkerhaus — Einblasdämmung von DEIKE & SOHN GmbH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-plaster text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
