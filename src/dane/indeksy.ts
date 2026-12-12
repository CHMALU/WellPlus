import type { Jezyk } from "@/i18n/jezyki";
import { LOKALE } from "@/i18n/jezyki";

// Tabela indeksów nośności (LI → kg na koło) i symboli prędkości (→ km/h) według ETRTO/ISO 4000.
// Tylko zakres używany przez opony ciężarowe w danych; brak wartości = funkcje zwracają undefined.
export const NOSNOSC_KG: Record<number, number> = {
  120: 1400,
  121: 1450,
  122: 1500,
  123: 1550,
  124: 1600,
  125: 1650,
  126: 1700,
  127: 1750,
  128: 1800,
  129: 1850,
  130: 1900,
  131: 1950,
  132: 2000,
  133: 2060,
  134: 2120,
  135: 2180,
  136: 2240,
  137: 2300,
  138: 2360,
  139: 2430,
  140: 2500,
  141: 2575,
  142: 2650,
  143: 2725,
  144: 2800,
  145: 2900,
  146: 3000,
  147: 3075,
  148: 3150,
  149: 3250,
  150: 3350,
  151: 3450,
  152: 3550,
  153: 3650,
  154: 3750,
  155: 3875,
  156: 4000,
  157: 4125,
  158: 4250,
  159: 4375,
  160: 4500,
  161: 4625,
  162: 4750,
  163: 4875,
  164: 5000,
  165: 5150,
  166: 5300,
  167: 5450,
  168: 5600,
  169: 5800,
  170: 6000,
};

export const PREDKOSC_KMH: Record<string, number> = { F: 80, G: 90, J: 100, K: 110, L: 120, M: 130, N: 140 };

const DO: Record<Jezyk, string> = { pl: "do", en: "up to", de: "bis" };

/**
 * „156/150L” → „4000/3350 kg, do 120 km/h”; „160K” → „4500 kg, do 110 km/h” (en „4,500 kg, up to 110 km/h”,
 * de „4.500 kg, bis 110 km/h”). Zwraca undefined, gdy kodu nie da się rozszyfrować (wtedy pokazujemy sam kod).
 */
export function rozszyfruj(kod: string, j: Jezyk = "pl"): string | undefined {
  const m = kod.trim().match(/^(\d{3})(?:\/(\d{3}))?\s*([A-Z])$/i);
  if (!m) return undefined;
  const p = NOSNOSC_KG[+m[1]];
  const b = m[2] ? NOSNOSC_KG[+m[2]] : undefined;
  const v = PREDKOSC_KMH[m[3].toUpperCase()];
  if (!p || (m[2] && !b) || !v) return undefined;
  const kg = (n: number) => n.toLocaleString(LOKALE[j].intl);
  return `${kg(p)}${b ? `/${kg(b)}` : ""}\u00a0kg, ${DO[j]}\u00a0${v}\u00a0km/h`;
}
