// Formy liczebników (Intl.PluralRules): pl ma formy one/few/many, en i de one/other. Osobny plik, bo używa go
// też komponent klienta (KatalogRozmiarow), a słowniki stron nie muszą trafiać do przeglądarki.
import type { Jezyk } from "./jezyki";
import { LOKALE } from "./jezyki";

export type Formy = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export const FORMY = {
  rozmiar: {
    pl: { one: "rozmiar", few: "rozmiary", many: "rozmiarów", other: "rozmiaru" },
    en: { one: "size", other: "sizes" },
    de: { one: "Größe", other: "Größen" },
  },
  pozycja: {
    pl: { one: "pozycja", few: "pozycje", many: "pozycji", other: "pozycji" },
    en: { one: "entry", other: "entries" },
    de: { one: "Eintrag", other: "Einträge" },
  },
  model: {
    pl: { one: "model", few: "modele", many: "modeli", other: "modelu" },
    en: { one: "model", other: "models" },
    de: { one: "Modell", other: "Modelle" },
  },
  bieznik: {
    pl: { one: "bieżnik", few: "bieżniki", many: "bieżników", other: "bieżnika" },
    en: { one: "tread pattern", other: "tread patterns" },
    de: { one: "Profil", other: "Profile" },
  },
} satisfies Record<string, Record<Jezyk, Formy>>;

/** „5 rozmiarów”, „5 sizes”, „5 Größen” (twarda spacja między liczbą a słowem). */
export function odmiana(j: Jezyk, n: number, formy: Formy) {
  const forma = new Intl.PluralRules(LOKALE[j].intl).select(n);
  return `${n}\u00a0${formy[forma] ?? formy.other}`;
}
