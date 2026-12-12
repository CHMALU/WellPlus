import type { Metadata, Viewport } from "next";
import { Barlow, Poppins } from "next/font/google";
import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import { STRONA } from "@/lib/strona";
import "./globals.css";

// Kierunek v2 (docs/design/kierunek.md): Poppins jak na starej stronie (cała strona), Barlow tylko w danych
// (tabele, rozmiary; Poppins ma cyfry proporcjonalne). latin-ext = ąćęłńśźż (w latin jest tylko ó).
const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});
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
export const viewport: Viewport = { themeColor: "#1a1318" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${poppins.variable} ${barlow.variable}`}>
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
