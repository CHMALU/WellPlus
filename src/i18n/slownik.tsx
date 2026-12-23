// Słownik interfejsu: jeden typowany obiekt na język (pl.tsx, en.tsx, de.tsx). Teksty z liczbami to funkcje,
// które dostają gotowe fragmenty (odmienione liczebniki, zakresy, nazwy osi z src/dane/tlumaczenia.ts).
// Dane opon (cechy, osie, warianty) są w src/dane/, nie tutaj.
import type { ReactNode } from "react";
import type { Jezyk } from "./jezyki";
import type { Zastosowanie } from "@/dane/modele";
import { pl } from "./pl";
import { en } from "./en";
import { de } from "./de";

export interface Slownik {
  meta: {
    /** Tytuł strony głównej i domyślny. */
    tytul: string;
    opis: string;
    rozmiaryTytul: string;
    rozmiaryOpis: string;
    rozmiaryOgTytul: string;
    /** Tytuł strony modelu (bez „| WellPlus”). */
    modelTytul: (p: { nazwa: string; osNa: string; typOpony: string }) => string;
    modelOpis: (p: {
      nazwa: string;
      osNa: string;
      typOpony: string;
      zast: Zastosowanie;
      zastosowanieDo: string;
      rozmiarow: string;
      zakres: string;
    }) => string;
    /** Product.category w danych strukturalnych. */
    kategoria: string;
    /** Organization.description (importer). */
    opisImportera: string;
  };
  uklad: {
    przejdz: string;
    logo: string;
    nawigacja: string;
    modele: string;
    rozmiary: string;
    kontakt: string;
    importer: string;
    jezyk: string;
  };
  /** Identyfikatory sekcji w adresie (#modele, #models). */
  kotwice: {
    modele: string;
    kontakt: string;
    obrecz: string;
    legenda: string;
    /** Karty zastosowań nad półką: kotwica wyróżnia pasujące modele na półce (WyborModelu). */
    zastosowanie: Record<Zastosowanie, string>;
  };
  stopka: {
    importer: string;
    kraj: string;
    mapa: string;
    wszystkieRozmiary: string;
    /** Opisowy tekst linku do strony importera (chmal.pl). */
    stronaImportera: string;
  };
  katalog: { opis: string; krotko: string; zrodlo: string; wedlug: string; wedlugLink: string };
  zdjecieKatalogu: string;
  altOpony: (nazwa: string, wariant?: string) => string;
  kontakt: {
    tytul: string;
    tekst: (importer: string) => ReactNode;
    telefon: Record<string, string>;
    altSiedziba: string;
    mapa: string;
    zapytaj: (nazwa: string) => string;
    /** „Gdzie kupić”: [etykieta, opisowy tekst linku] dla firm i klientów indywidualnych (SKLEPY w lib/strona.ts). */
    gdzieKupic: { tytul: string; firmy: [string, string]; indywidualni: [string, string]; jezykStron: string };
  };
  legenda: { tytul: string; pozycje: { dt: string; dd: string }[] };
  tabela: {
    rozmiar: string;
    model: string;
    os: string;
    pr: string;
    indeks: string;
    bieznik: string;
    opor: string;
    przyczepnosc: string;
    halas: string;
    glebokosc: string;
    /** Etykiety komórek na telefonie. */
    krotko: { opor: string; mokry: string; halas: string; glebokosc: string };
    brakEU: string;
    brakGlebokosci: string;
    brakDanych: string;
    podpisModelu: (nazwa: string) => string;
    podpisObreczy: (cale: string) => string;
  };
  filtr: {
    os: string;
    obrecz: string;
    wszystkie: string;
    obreczNaglowek: (cale: string) => string;
    jakCzytac: string;
    brakNaOs: string;
  };
  glowna: {
    haslo: string;
    podtytul: string;
    altHero: string;
    lead: (p: {
      bieznikow: string;
      rozmiarow: string;
      zakres: ReactNode;
      oznaczone: boolean;
    }) => ReactNode;
    dobierz: string;
    wszystkieRozmiary: string;
    modeleTytul: string;
    panelOpis: (p: { osNa: string; rozmiarow: string; zakres: string; oznaczenia: string }) => string;
    oraz: string;
    rozmiaryIDane: (nazwa: string) => ReactNode;
    zastosowaniaTytul: ReactNode;
    /** Przycisk karty zastosowania: „Pokaż 3 bieżniki”. */
    pokazBiezniki: (ile: string) => string;
    /** Przyciski slidera bieżników (nazwy dla czytnika ekranu) i grupa „wariant bieżnika”. */
    slider: { poprzedni: string; nastepny: string; wariant: string };
    /** Wiersz pod przyciskami pierwszego ekranu. */
    importerWPolsce: (importer: string) => string;
    zastosowania: Record<Zastosowanie, { haslo: string; alt: string; zdanie: string }>;
    znajdzRozmiar: string;
    znajdzRozmiarTekst: ReactNode;
    obrecz: (cale: string) => string;
    tabelaWszystkich: string;
  };
  lista: { altZdjecia: string; tytul: string; tekst: ReactNode };
  model: {
    okruszki: string;
    rozmiary: string;
    bieznikNa: (osNa: string) => string;
    zdanie: (zastosowanieDo: string) => string;
    kafle: { rozmiary: string; obrecze: string; os: string; oznaczenia: string };
    cechy: string;
    zdjecie: Record<Zastosowanie, string>;
    rozmiaryTytul: (nazwa: string) => string;
    wersje: (pozycji: string) => string;
    inne: string;
  };
}

const SLOWNIKI: Record<Jezyk, Slownik> = { pl, en, de };

export const slownik = (j: Jezyk) => SLOWNIKI[j];
