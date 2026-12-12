import { Naglowek } from "@/components/Naglowek";
import { Stopka } from "@/components/Stopka";
import type { Jezyk } from "@/i18n/jezyki";
import { slownik } from "@/i18n/slownik";
import { barlow, poppins } from "@/lib/fonty";
import "@/app/globals.css";

/**
 * Dokument strony w języku `j` (wspólny dla root layoutów pl i [lang] oraz strony 404): `<html lang>`, link do
 * treści, nagłówek, stopka. `przelacznikNaGlowna`: przełącznik języka prowadzi na strony główne (strona 404).
 */
export function Uklad({
  j,
  przelacznikNaGlowna = false,
  children,
}: {
  j: Jezyk;
  przelacznikNaGlowna?: boolean;
  children: React.ReactNode;
}) {
  const t = slownik(j);
  return (
    <html lang={j} className={`${poppins.variable} ${barlow.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bialy focus:px-4 focus:py-2"
        >
          {t.uklad.przejdz}
        </a>
        <Naglowek j={j} przelacznikNaGlowna={przelacznikNaGlowna} />
        <main id="tresc" className="flex-1">
          {children}
        </main>
        <Stopka j={j} />
      </body>
    </html>
  );
}
