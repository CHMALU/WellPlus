// Dane opon WellPlus. Źródło wartości: katalog producenta „wellplus 欧洲tbr折页 2023.4.13”
// (assets/WellPlus Katalog.pdf ze starej strony, w repo: public/katalog/wellplus-katalog-2023.pdf).
// Zestaw modeli: stara strona well-plus.pl (2023-08). Opisy cech: tłumaczenie punktów z katalogu (2026-12) bez
// zdań o niskim oporze toczenia i oszczędności paliwa, bo etykieta UE tych modeli tego nie potwierdza (klasy C–D). Rozmiary oznaczone w katalogu
// jako „Developing” pominięte. Puste pola = katalog nie podaje wartości. Niczego tu nie dopisujemy z głowy.

export type Klasa = "A" | "B" | "C" | "D" | "E";
export type Os = "prowadząca" | "napędowa" | "naczepa" | "wszystkie";
export type Zastosowanie = "regionalne" | "on-off";

export interface Rozmiar {
  rozmiar: string;
  pr: string;
  indeks: string;
  indeksAlt?: string;
  wariant?: string;
  opor?: Klasa;
  przyczepnosc?: Klasa;
  halas?: number;
  glebokosc?: number;
}

export interface Zdjecie {
  obraz: string;
  podpis?: string;
}

export interface Model {
  slug: string;
  nazwa: string;
  os: Os;
  zastosowanie: Zastosowanie;
  cechy: string[];
  zdjecia: Zdjecie[];
  mPlusS: boolean;
  pmsf: boolean;
  rozmiary: Rozmiar[];
}

export const OS_NAZWA: Record<Os, string> = {
  prowadząca: "oś prowadząca",
  napędowa: "oś napędowa",
  naczepa: "naczepa",
  wszystkie: "wszystkie osie",
};

/** Po „na”: „opona na oś prowadzącą”, „na naczepę”. */
export const OS_NA: Record<Os, string> = {
  prowadząca: "oś prowadzącą",
  napędowa: "oś napędową",
  naczepa: "naczepę",
  wszystkie: "wszystkie osie",
};

/** „opona … do transportu regionalnego”. */
export const ZASTOSOWANIE_DO: Record<Zastosowanie, string> = {
  regionalne: "do transportu regionalnego",
  "on-off": "do jazdy po drogach i\u00a0w\u00a0terenie",
};

export const ZASTOSOWANIE_NAZWA: Record<Zastosowanie, string> = {
  regionalne: "transport regionalny",
  "on-off": "drogi i teren",
};

const s = (rozmiar: string, pr: string, indeks: string, reszta: Partial<Rozmiar> = {}): Rozmiar => ({
  rozmiar,
  pr,
  indeks,
  ...reszta,
});

export const MODELE: Model[] = [
  {
    slug: "power-s",
    nazwa: "POWER S",
    os: "prowadząca",
    zastosowanie: "regionalne",
    cechy: [
      "Wielokątne rowki usztywniają bieżnik i zmniejszają hałas toczenia.",
      "Lamele na bieżniku poprawiają przyczepność na mokrej nawierzchni i hamowanie na śniegu.",
      "Żebra o dobranej szerokości zużywają się równomiernie.",
      "Zmodernizowana mieszanka bieżnika na wysoki przebieg.",
    ],
    zdjecia: [
      { obraz: "power-s-3-rowki", podpis: "3 rowki" },
      { obraz: "power-s-4-rowki", podpis: "4 rowki" },
    ],
    mPlusS: true,
    pmsf: true,
    rozmiary: [
      s("215/75R17.5", "16PR", "128/126M", {
        wariant: "3 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 13,
      }),
      s("215/75R17.5", "18PR", "135/133J", {
        wariant: "3 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 13,
      }),
      s("235/75R17.5", "16PR", "132/130M", {
        wariant: "3 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 13,
      }),
      s("235/75R17.5", "18PR", "143/141J", {
        wariant: "3 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 13,
      }),
      s("245/70R17.5", "18PR", "143/141J", {
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 13,
      }),
      s("265/70R19.5", "16PR", "140/138M", {
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 14,
      }),
      s("265/70R19.5", "18PR", "143/141J", {
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 14,
      }),
      s("285/70R19.5", "18PR", "146/144L", {
        indeksAlt: "144/142M",
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 14.5,
      }),
      s("285/70R19.5", "20PR", "150/148J", {
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 14.5,
      }),
      s("295/80R22.5", "18PR", "154/149M", {
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 16,
      }),
      s("315/60R22.5", "20PR", "154/150L", {
        indeksAlt: "152/148M",
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 14,
      }),
      s("315/70R22.5", "20PR", "156/150L", {
        indeksAlt: "154/150M",
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 15,
      }),
      s("315/80R22.5", "20PR", "158/150L", {
        indeksAlt: "154/150M",
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 16,
      }),
      s("385/55R22.5", "20PR", "160K", {
        indeksAlt: "158L",
        wariant: "4 rowki",
        opor: "D",
        przyczepnosc: "C",
        halas: 71,
        glebokosc: 15,
      }),
    ],
  },
  {
    slug: "power-d",
    nazwa: "POWER D",
    os: "napędowa",
    zastosowanie: "regionalne",
    cechy: [
      "Lamele 3D usztywniają bieżnik i poprawiają przyczepność na mokrej nawierzchni.",
      "Rowki boczne dają równomierne zużycie i cichszą jazdę.",
      "Kierunkowa rzeźba bieżnika z lamelami trzyma trakcję na mokrym podłożu i śniegu.",
      "Nowa mieszanka bieżnika na wysoki przebieg.",
    ],
    zdjecia: [
      { obraz: "power-d-6-blokow", podpis: "6 bloków" },
      { obraz: "power-d-5-blokow", podpis: "5 bloków" },
    ],
    mPlusS: true,
    pmsf: true,
    rozmiary: [
      s("215/75R17.5", "16PR", "128/126M", {
        wariant: "5 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 15,
      }),
      s("295/60R22.5", "18PR", "150/147L", {
        wariant: "6 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 18,
      }),
      s("295/80R22.5", "18PR", "154/149M", {
        wariant: "6 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 20,
      }),
      s("315/60R22.5", "20PR", "154/150L", {
        indeksAlt: "152/148M",
        wariant: "6 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 18,
      }),
      s("315/70R22.5", "20PR", "156/150L", {
        indeksAlt: "154/150M",
        wariant: "6 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 19.5,
      }),
      s("315/80R22.5", "20PR", "156/150L", {
        indeksAlt: "154/150M",
        wariant: "6 bloków",
        opor: "D",
        przyczepnosc: "C",
        halas: 72,
        glebokosc: 20,
      }),
    ],
  },
  {
    slug: "power-t",
    nazwa: "POWER T",
    os: "naczepa",
    zastosowanie: "regionalne",
    cechy: [
      "Szeroka opona pojedyncza (wide base) do transportu drogowego.",
      "Opasanie ze stali o podwyższonej wytrzymałości wzmacnia karkas i zwiększa nośność.",
      "Mieszanka bieżnika odporna na ścieranie wydłuża żywotność bieżnika.",
      "Wzmocnione barki opony.",
      "Rowki w środkowej części bieżnika odprowadzają ciepło.",
    ],
    zdjecia: [{ obraz: "power-t" }],
    mPlusS: true,
    pmsf: true,
    rozmiary: [
      s("385/55R22.5", "20PR", "160K", { indeksAlt: "158L" }),
      s("385/65R22.5", "20PR", "160K", { opor: "B", przyczepnosc: "B", halas: 70, glebokosc: 15.5 }),
      s("385/65R22.5", "24PR", "164K", { opor: "B", przyczepnosc: "B", halas: 70, glebokosc: 15.5 }),
      s("435/50R19.5", "22PR", "160J"),
      s("445/45R19.5", "22PR", "160J"),
    ],
  },
  {
    slug: "power-a",
    nazwa: "POWER A",
    os: "wszystkie",
    zastosowanie: "on-off",
    cechy: [
      "Rzeźba bieżnika zaprojektowana pod trakcję i równomierne zużycie.",
      "Wzmocniony karkas dla prowadzenia i stabilnego śladu opony.",
      "Mieszanka odporna na ścieranie i gęsta rzeźba (mało pustych przestrzeni) na większy przebieg.",
      "Zygzakowate rowki poprawiają trakcję.",
    ],
    zdjecia: [{ obraz: "power-a" }],
    mPlusS: true,
    pmsf: true,
    rozmiary: [
      s("13R22.5", "20PR", "156/150K", { opor: "C", przyczepnosc: "B", halas: 70, glebokosc: 18.5 }),
      s("315/80R22.5", "20PR", "161/157J", { opor: "C", przyczepnosc: "B", halas: 70, glebokosc: 19 }),
    ],
  },
  {
    slug: "power-d-plus",
    nazwa: "POWER D+",
    os: "napędowa",
    zastosowanie: "on-off",
    cechy: [
      "Wzmocniona stopka zwiększa nośność.",
      "Karkas i opasanie o wysokiej wytrzymałości.",
      "Guma odporna na ścieranie, wykruszanie i przecięcia, na długi przebieg.",
      "Masywne bloki z mostkami chronią przed kamieniami i przecięciami.",
      "Poszerzony bieżnik o specjalnej rzeźbie dla pewnej trakcji.",
    ],
    zdjecia: [{ obraz: "power-d-plus" }],
    mPlusS: true,
    pmsf: true,
    rozmiary: [
      s("13R22.5", "20PR", "156/150K", { opor: "D", przyczepnosc: "A", halas: 73, glebokosc: 22 }),
      s("315/80R22.5", "20PR", "156/150K", { opor: "D", przyczepnosc: "A", halas: 73, glebokosc: 22 }),
    ],
  },
];

export const model = (slug: string) => MODELE.find((m) => m.slug === slug);

/** Wszystkie rozmiary ze wskazaniem modelu (wyszukiwarka rozmiarów na stronie katalogu). */
export const wszystkieRozmiary = () => MODELE.flatMap((m) => m.rozmiary.map((r) => ({ ...r, model: m })));

/** Średnica obręczy z rozmiaru, do grupowania: „315/80R22.5” → „22.5”. */
export const obrecz = (rozmiar: string) => rozmiar.split("R")[1];
