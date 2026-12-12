import type { Rozmiar } from "@/dane/modele";
import type { Jezyk } from "@/i18n/jezyki";
import { LOKALE } from "@/i18n/jezyki";
import { FORMY, odmiana } from "@/i18n/liczebniki";

const NBSP = "\u00a0";
const BRAK = "–";

/** „315/80R22.5” → „315/80 R22.5” (twarda spacja; kropka zostaje we wszystkich językach, bo to oznaczenie z boku
 *  opony, nie liczba). */
export const pokazRozmiar = (r: string) => r.replace(/R/, `${NBSP}R`);

/** Liczba w tekście: pl i de z przecinkiem dziesiętnym, en z kropką. */
export const liczba = (n: number, j: Jezyk = "pl") =>
  n.toLocaleString(LOKALE[j].intl, { minimumFractionDigits: n % 1 ? 1 : 0 });

export const glebokosc = (r: Rozmiar, j: Jezyk = "pl") =>
  r.glebokosc == null ? BRAK : `${liczba(r.glebokosc, j)}${NBSP}mm`;
export const halas = (r: Rozmiar) => (r.halas == null ? BRAK : `${r.halas}${NBSP}dB`);
export const indeks = (r: Rozmiar) => (r.indeksAlt ? `${r.indeks} (${r.indeksAlt})` : r.indeks);

/** Liczba różnych rozmiarów (ten sam rozmiar w kilku wersjach PR liczy się raz). */
export const rozmiarow = (rozmiary: Rozmiar[] | number, j: Jezyk = "pl") =>
  odmiana(j, typeof rozmiary === "number" ? rozmiary : new Set(rozmiary.map((r) => r.rozmiar)).size, FORMY.rozmiar[j]);

/** Liczba wierszy tabeli (rozmiar + PR + indeks). */
export const pozycji = (n: number, j: Jezyk = "pl") => odmiana(j, n, FORMY.pozycja[j]);

/** Średnica obręczy bez znaku cala: pl/de „22,5”, en „22.5”. */
export const srednica = (obrecz: string, j: Jezyk = "pl") => (j === "en" ? obrecz : obrecz.replace(".", ","));

/** Średnica obręczy z cudzysłowem calowym: „22.5” → pl „22,5″”, en „22.5″”, de „22,5″”. */
export const cale = (obrecz: string, j: Jezyk = "pl") => `${srednica(obrecz, j)}″`;

/** Zakres średnic obręczy modelu, np. „17,5–22,5″”. */
export function zakresObreczy(rozmiary: Rozmiar[], j: Jezyk = "pl") {
  const sr = [...new Set(rozmiary.map((r) => r.rozmiar.split("R")[1]))].sort((a, b) => parseFloat(a) - parseFloat(b));
  // U+2060 (word joiner) po półpauzie: zakres nie łamie się na „17,5–” / „22,5″”.
  return sr.length === 1 ? cale(sr[0], j) : `${srednica(sr[0], j)}–⁠${cale(sr.at(-1)!, j)}`;
}

/** Kotwica wiersza rozmiaru: „315/80R22.5” → „r-315-80r22-5” (ta sama we wszystkich językach). */
export const kotwicaRozmiaru = (r: string) => `r-${r.toLowerCase().replace(/[/.]/g, "-")}`;

/** Kotwica grupy obręczy: „22.5” → „obrecz-22-5” (prefiks ze słownika: en „rim”, de „felge”). */
export const kotwicaObreczy = (o: string, prefiks = "obrecz") => `${prefiks}-${o.replace(".", "-")}`;

/** Porządek rozmiarów: obręcz, szerokość, profil („13R22.5” ma szerokość 13 cali i trafia na początek grupy). */
export function porzadekRozmiarow(a: string, b: string) {
  const [sa, ra] = a.split("R");
  const [sb, rb] = b.split("R");
  const [wa, pa = 0] = sa.split("/").map(parseFloat);
  const [wb, pb = 0] = sb.split("/").map(parseFloat);
  return parseFloat(ra) - parseFloat(rb) || wa - wb || pa - pb;
}
