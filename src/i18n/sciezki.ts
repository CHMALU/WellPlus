// Adresy stron we wszystkich językach. Segment listy rozmiarów przetłumaczony, slug modelu bez zmian (nazwa modelu).
import type { Jezyk } from "./jezyki";

export type StronaId =
  | { typ: "glowna" }
  | { typ: "lista" }
  | { typ: "model"; slug: string }
  /** Poradnik jest tylko po polsku: w innym języku adres prowadzi na stronę główną tego języka (przełącznik). */
  | { typ: "poradnik" }
  | { typ: "artykul"; slug: string };

export const PORADNIK = "poradnik";

export const SEGMENT_LISTY: Record<Jezyk, string> = {
  pl: "opony-ciezarowe",
  en: "truck-tyres",
  de: "lkw-reifen",
};

const prefiks = (j: Jezyk) => (j === "pl" ? "" : `/${j}`);

/** Ścieżka strony w języku: glowna → "/" | "/en", lista → "/opony-ciezarowe" | "/en/truck-tyres", model → …/power-s. */
export function sciezka(j: Jezyk, s: StronaId): string {
  if (s.typ === "glowna") return prefiks(j) || "/";
  if (s.typ === "poradnik" || s.typ === "artykul")
    return j !== "pl" ? prefiks(j) : `/${PORADNIK}${s.typ === "artykul" ? `/${s.slug}` : ""}`;
  const lista = `${prefiks(j)}/${SEGMENT_LISTY[j]}`;
  return s.typ === "lista" ? lista : `${lista}/${s.slug}`;
}

export const GLOWNA: StronaId = { typ: "glowna" };
export const LISTA: StronaId = { typ: "lista" };

/** Strona główna z kotwicą: "/#modele", "/en#models". */
export const naGlownej = (j: Jezyk, kotwica: string) => `${prefiks(j) || "/"}#${kotwica}`;

/** Adres → strona (przełącznik języka). Nieznany adres → strona główna języka. */
export function rozpoznaj(adres: string): StronaId {
  const cz = adres.split(/[?#]/)[0].split("/").filter(Boolean);
  const j: Jezyk = cz[0] === "en" || cz[0] === "de" ? cz[0] : "pl";
  if (j !== "pl") cz.shift();
  if (j === "pl" && cz[0] === PORADNIK) return cz.length === 1 ? { typ: "poradnik" } : { typ: "artykul", slug: cz[1] };
  if (cz[0] !== SEGMENT_LISTY[j]) return GLOWNA;
  return cz.length === 1 ? LISTA : cz.length === 2 ? { typ: "model", slug: cz[1] } : GLOWNA;
}
