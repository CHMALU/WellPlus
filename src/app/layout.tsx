import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import { STRONA } from "@/lib/strona";
import "./globals.css";

// Barlow: grotesk wywiedziony ze znaków drogowych (docs/design/kierunek.md). Jeden krój, trzy grubości.
// latin-ext = ąćęłńśźż (w latin jest tylko ó).
const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(STRONA.url),
  title: { default: "Opony ciężarowe WellPlus", template: "%s | WellPlus" },
  description: STRONA.opisDomyslny,
  openGraph: { type: "website", locale: "pl_PL", siteName: "WellPlus", images: ["/og/wellplus.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
};

// Kolor paska przeglądarki = --color-noc (metadane wymagają wartości, nie zmiennej CSS).
export const viewport: Viewport = { themeColor: "#1c1917" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={barlow.variable}>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-bialy focus:px-4 focus:py-2"
        >
          Przejdź do treści
        </a>
        <Naglowek />
        <main id="tresc" className="flex-1">
          {children}
        </main>
        <Stopka />
      </body>
    </html>
  );
}
