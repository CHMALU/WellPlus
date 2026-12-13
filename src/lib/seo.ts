// Metadane SEO wspólne dla wszystkich stron i języków: pełne adresy, hreflang, Open Graph.
// Open Graph zawsze jako pełny obiekt: Next łączy metadane płytko i `openGraph` strony zastępuje cały obiekt
// z layoutu (bez tego strona traci og:image, og:site_name, og:locale).
import type { Metadata } from "next";
import type { Jezyk } from "@/i18n/jezyki";
import { JEZYKI, LOKALE, X_DEFAULT } from "@/i18n/jezyki";
import type { StronaId } from "@/i18n/sciezki";
import { GLOWNA, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { STRONA } from "@/lib/strona";

/** Pełny adres strony: „https://well-plus.pl”, „https://well-plus.pl/en/truck-tyres/power-s”. */
export const adres = (j: Jezyk, s: StronaId) => {
  const p = sciezka(j, s);
  return STRONA.url + (p === "/" ? "" : p);
};

/** hreflang: wszystkie wersje strony (z nią samą) i x-default. */
export const wersje = (s: StronaId): Record<string, string> => ({
  ...Object.fromEntries(JEZYKI.map((j) => [j, adres(j, s)])),
  "x-default": adres(X_DEFAULT, s),
});

/** Obraz udostępniania: pl w /og/, en i de w /og/<język>/ (napisy w języku strony, scripts/og.py). */
const obrazOg = (j: Jezyk, s: StronaId) =>
  `${j === "pl" ? "/og" : `/og/${j}`}/${s.typ === "model" ? s.slug : "wellplus"}.png`;

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/** Pełny obiekt Open Graph strony (type, locale, site_name, url, image + tytuł i opis strony). */
export const og = (j: Jezyk, s: StronaId, tytul?: string, opis?: string): OpenGraph => ({
  type: "website",
  locale: LOKALE[j].og,
  alternateLocale: JEZYKI.filter((x) => x !== j).map((x) => LOKALE[x].og),
  siteName: STRONA.nazwa,
  url: adres(j, s),
  images: [{ url: obrazOg(j, s), width: 1200, height: 630 }],
  ...(tytul && { title: tytul }),
  ...(opis && { description: opis }),
});

/** Metadane strony: tytuł, opis, canonical na siebie, hreflang, pełny Open Graph. */
export function metadaneStrony(
  j: Jezyk,
  s: StronaId,
  { tytul, opis, tytulOg }: { tytul?: string; opis: string; tytulOg: string },
): Metadata {
  return {
    ...(tytul && { title: tytul }),
    description: opis,
    alternates: { canonical: adres(j, s), languages: wersje(s) },
    openGraph: og(j, s, tytulOg, opis),
  };
}

/**
 * Metadane strony poradnika (tylko pl): canonical bez hreflang (nie ma wersji w innych językach), Open Graph bez
 * alternatywnych lokalizacji, typ „article” dla artykułu.
 */
export function metadanePoradnika(s: StronaId, { tytul, opis }: { tytul: string; opis: string }): Metadata {
  return {
    title: tytul,
    description: opis,
    alternates: { canonical: adres("pl", s) },
    openGraph: { ...og("pl", s, tytul, opis), alternateLocale: [], type: s.typ === "artykul" ? "article" : "website" },
  };
}

/** Metadane root layoutu języka (domyślny tytuł, szablon „… | WellPlus”, ikony). */
export function metadaneUkladu(j: Jezyk): Metadata {
  const t = slownik(j);
  return {
    metadataBase: new URL(STRONA.url),
    title: { default: t.meta.tytul, template: `%s | ${STRONA.nazwa}` },
    description: t.meta.opis,
    openGraph: og(j, GLOWNA, t.meta.tytul, t.meta.opis),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/apple-touch-icon.png",
    },
    formatDetection: { telephone: false },
  };
}
