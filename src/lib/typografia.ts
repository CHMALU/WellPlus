// Polska typografia w treści: twarda spacja po jednoliterowych spójnikach i przyimkach (sierotki)
// oraz między liczbą a jednostką. Stosowane do tekstów z danych przed renderowaniem.
import type { Jezyk } from "@/i18n/jezyki";

const NBSP = "\u00a0";

const jednostki = (tekst: string) => tekst.replace(/(\d)\s+(mm|kg|dB|km\/h|MB|%)/g, `$1${NBSP}$2`);

export function sierotki(tekst: string): string {
  return jednostki(tekst.replace(/(?<=^|[\s(„])([aiouwzAIOUWZ])\s+/g, `$1${NBSP}`));
}

/** Typografia tekstu w języku strony: pl sierotki i jednostki, en/de tylko liczba–jednostka. */
export const typografia = (j: Jezyk) => (j === "pl" ? sierotki : jednostki);
