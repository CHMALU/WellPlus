import type { Rozmiar } from "@/dane/modele";

const NBSP = " ";
const BRAK = "–";

/** „315/80R22.5” → „315/80 R22.5” (twarda spacja; kropka zostaje, bo to oznaczenie z boku opony, nie liczba). */
export const pokazRozmiar = (r: string) => r.replace(/R/, `${NBSP}R`);

/** Liczby w tekście po polsku: przecinek dziesiętny. */
export const liczba = (n: number) => n.toLocaleString("pl-PL", { minimumFractionDigits: n % 1 ? 1 : 0 });

export const glebokosc = (r: Rozmiar) => (r.glebokosc == null ? BRAK : `${liczba(r.glebokosc)}${NBSP}mm`);
export const halas = (r: Rozmiar) => (r.halas == null ? BRAK : `${r.halas}${NBSP}dB`);
export const indeks = (r: Rozmiar) => (r.indeksAlt ? `${r.indeks} (${r.indeksAlt})` : r.indeks);

/** Odmiana liczebnika: odmiana(5, ["rozmiar", "rozmiary", "rozmiarów"]) → „5 rozmiarów”. */
export function odmiana(n: number, [jeden, kilka, wiele]: [string, string, string]) {
  const j = n % 10;
  const d = n % 100;
  if (n === 1) return `${n}${NBSP}${jeden}`;
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return `${n}${NBSP}${kilka}`;
  return `${n}${NBSP}${wiele}`;
}

/** Liczba różnych rozmiarów (ten sam rozmiar w kilku wersjach PR liczy się raz). */
export const rozmiarow = (rozmiary: Rozmiar[] | number) =>
  odmiana(typeof rozmiary === "number" ? rozmiary : new Set(rozmiary.map((r) => r.rozmiar)).size, [
    "rozmiar",
    "rozmiary",
    "rozmiarów",
  ]);

/** Liczba wierszy tabeli (rozmiar + PR + indeks). */
export const pozycji = (n: number) => odmiana(n, ["pozycja", "pozycje", "pozycji"]);

/** Średnica obręczy po polsku: „22.5” → „22,5″”. */
export const cale = (obrecz: string) => `${obrecz.replace(".", ",")}″`;

/** Zakres średnic obręczy modelu, np. „17,5–22,5″”. */
export function zakresObreczy(rozmiary: Rozmiar[]) {
  const sr = [...new Set(rozmiary.map((r) => r.rozmiar.split("R")[1]))].sort((a, b) => parseFloat(a) - parseFloat(b));
  // U+2060 (word joiner) po półpauzie: zakres nie łamie się na „17,5–” / „22,5″”.
  return sr.length === 1 ? cale(sr[0]) : `${sr[0].replace(".", ",")}–\u2060${cale(sr.at(-1)!)}`;
}

/** Kotwica wiersza rozmiaru: „315/80R22.5” → „r-315-80r22-5”. */
export const kotwicaRozmiaru = (r: string) => `r-${r.toLowerCase().replace(/[/.]/g, "-")}`;

/** Kotwica grupy obręczy: „22.5” → „obrecz-22-5”. */
export const kotwicaObreczy = (o: string) => `obrecz-${o.replace(".", "-")}`;

/** Porządek rozmiarów: obręcz, szerokość, profil („13R22.5” ma szerokość 13 cali i trafia na początek grupy). */
export function porzadekRozmiarow(a: string, b: string) {
  const [sa, ra] = a.split("R");
  const [sb, rb] = b.split("R");
  const [wa, pa = 0] = sa.split("/").map(parseFloat);
  const [wb, pb = 0] = sb.split("/").map(parseFloat);
  return parseFloat(ra) - parseFloat(rb) || wa - wb || pa - pb;
}
