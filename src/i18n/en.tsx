// Słownik en (British English: tyre, catalogue). Terminy z katalogu producenta 2023 (po angielsku): steer, drive,
// trailer, all position, regional, on&off road, tread depth, rolling resistance (RR), wet grip (WG), noise.
// Do przejrzenia przez native speakera z branży (decyzja Dawida).
import type { Slownik } from "./slownik";

export const en: Slownik = {
  meta: {
    tytul: "WellPlus truck tyres",
    opis: "WellPlus truck tyres for steer, drive and trailer axles: sizes, load indexes and EU tyre label data. Importer in Poland: Hurtownia Ogumienia i Szyb Chmal, Żary.",
    rozmiaryTytul: "Truck tyre sizes",
    rozmiaryOpis:
      "All WellPlus truck tyre sizes in one table: 17.5″, 19.5″ and 22.5″ rims, load indexes, tread depth and EU tyre label.",
    rozmiaryOgTytul: "WellPlus truck tyre sizes",
    modelTytul: ({ nazwa, typOpony }) => `${nazwa} – ${typOpony}`,
    modelOpis: ({ nazwa, typOpony, zastosowanieDo, rozmiarow, zakres }) =>
      `${nazwa}: WellPlus ${typOpony} ${zastosowanieDo}. ${rozmiarow} (${zakres}) with load indexes and EU tyre label data.`,
    kategoria: "Truck tyres",
    opisImportera: "Importer of WellPlus truck tyres in Poland.",
  },
  uklad: {
    przejdz: "Skip to content",
    logo: "WellPlus, home page",
    nawigacja: "Main",
    modele: "Models",
    rozmiary: "Sizes",
    kontakt: "Contact",
    importer: "Importer",
    jezyk: "Language",
  },
  kotwice: {
    modele: "models",
    kontakt: "contact",
    obrecz: "rim",
    legenda: "key",
    zastosowanie: { regionalne: "regional", "on-off": "on-off-road" },
  },
  stopka: {
    importer: "Importer:",
    kraj: ", Poland",
    mapa: "Map",
    wszystkieRozmiary: "All sizes",
    stronaImportera: "Importer’s website: chmal.pl",
  },
  katalog: {
    opis: "Manufacturer’s 2023 catalogue (PDF)",
    krotko: "Catalogue (PDF)",
    zrodlo: "Data source:",
    wedlug: "Description and data from the",
    wedlugLink: "manufacturer’s 2023 catalogue (PDF)",
  },
  zdjecieKatalogu: "Photo from the WellPlus 2023 catalogue",
  altOpony: (nazwa, wariant) => `WellPlus ${nazwa} tyre${wariant ? `, tread: ${wariant}` : ""}`,
  kontakt: {
    tytul: "Contact the importer",
    tekst: (importer) => (
      <>
        WellPlus tyres are imported into Poland by {importer}, based in Żary. You can reach the importer by phone or
        e-mail.
      </>
    ),
    telefon: { stacjonarny: "landline", komórkowy: "mobile" },
    altSiedziba: "Chmal company building on ul. Gospodarcza in Żary: service hall with six doors and customer office",
    mapa: "Show on Google Maps",
    zapytaj: (nazwa) => `Ask about ${nazwa}`,
    gdzieKupic: {
      tytul: "Where to buy",
      firmy: ["Businesses:", "oponyipc.pl, B2B wholesale portal"],
      indywidualni: ["Private customers:", "zielonaopona.pl, online shop with truck tyres"],
      jezykStron: "Both websites are in Polish.",
    },
  },
  legenda: {
    tytul: "How to read the markings",
    pozycje: [
      {
        dt: "315/80 R22.5",
        dd: "Tyre width 315\u00a0mm, aspect ratio 80% (sidewall height as a percentage of width), radial construction (R), rim diameter 22.5\u00a0inches.",
      },
      {
        dt: "156/150L (154/150M)",
        dd: "Load index for single and dual fitment, and speed symbol: 156\u00a0=\u00a04,000\u00a0kg, 150\u00a0=\u00a03,350\u00a0kg, L\u00a0=\u00a0up to 120\u00a0km/h. In brackets: a second permitted combination (M\u00a0=\u00a0up to 130\u00a0km/h).",
      },
      {
        dt: "PR",
        dd: "Ply rating: a nominal number of plies that indicates the strength of the casing in a given size.",
      },
      {
        dt: "Rolling resistance, wet grip, noise",
        dd: "Values from the EU tyre label: classes from A (best) to E, and external rolling noise in decibels. A dash means the catalogue gives no value.",
      },
      {
        dt: "M+S and 3PMSF",
        dd: "M+S: mud and snow. 3PMSF (three-peak mountain snowflake): the tyre has passed a snow traction test.",
      },
    ],
  },
  tabela: {
    rozmiar: "Size",
    model: "Model",
    os: "Axle",
    pr: "PR",
    indeks: "Load index and speed symbol",
    bieznik: "Tread",
    opor: "Rolling resistance",
    przyczepnosc: "Wet grip",
    halas: "Noise",
    glebokosc: "Tread depth",
    krotko: { opor: "Rolling res.", mokry: "Wet grip", halas: "Noise", glebokosc: "Tread depth" },
    brakEU: "The catalogue gives no EU label values",
    brakGlebokosci: " or tread depth",
    brakDanych: "no data",
    podpisModelu: (nazwa) => `Sizes of the WellPlus ${nazwa} tyre`,
    podpisObreczy: (cale) => `WellPlus tyres for ${cale} rims`,
  },
  filtr: {
    os: "Axle",
    obrecz: "Rim",
    wszystkie: "all",
    obreczNaglowek: (cale) => `${cale} rims`,
    jakCzytac: "how to read the markings",
    brakNaOs: "No sizes for this axle.",
  },
  glowna: {
    haslo: "Tyres? Only",
    podtytul: "truck tyres",
    altHero:
      "Red tractor unit with semi-trailer on a motorway, seen through the inside of a WellPlus POWER S tyre (2023 catalogue cover)",
    naJakaOs: "Which axle?",
    szybkiWybor: {
      "power-s": "steer",
      "power-d": "drive",
      "power-t": "trailer",
      "power-a": "all positions",
    },
    lead: ({ bieznikow, rozmiarow, zakres, oznaczone, importer }) => (
      <>
        {bieznikow} for steer, drive and trailer axles and for off-road use, {rozmiarow} for {zakres} rims
        {oznaczone ? ", all marked M+S and 3PMSF" : ""}. They are imported into Poland by {importer}, based in Żary.
      </>
    ),
    dobierz: "Choose a tread",
    wszystkieRozmiary: "All sizes",
    modeleTytul: "WellPlus tread patterns",
    modeleOpis: (modeli) => `${modeli}, each for a different axle or application. Select a tyre to see what it is for.`,
    panelOpis: ({ osNa, rozmiarow, zakres, oznaczenia }) =>
      `Tyre for ${osNa}, ${rozmiarow} for ${zakres} rims, marked ${oznaczenia}.`,
    oraz: " and ",
    rozmiaryIDane: (nazwa) => `${nazwa} sizes and data`,
    zastosowaniaTytul: "On the road and on site",
    pokazBiezniki: (ile) => `Show ${ile}`,
    pokazWszystkie: "Show all",
    zastosowania: {
      regionalne: {
        alt: "Tractor unit with semi-trailer on an empty road at dusk (photo from the WellPlus catalogue)",
        zdanie: "Tread patterns for steer, drive and trailer axles on everyday routes.",
      },
      "on-off": {
        alt: "Red tipper truck on a construction site, soil flying from under the wheels (photo from the WellPlus catalogue)",
        zdanie: "On/off-road tread patterns for roads and construction sites.",
      },
    },
    znajdzRozmiar: "Find your size",
    znajdzRozmiarTekst:
      "The size is on the tyre sidewall, e.g. 315/80\u00a0R22.5. Click a size to see the models available in it, with load index and EU tyre label.",
    obrecz: (cale) => `${cale} rims`,
    tabelaWszystkich: "Table of all sizes",
  },
  lista: {
    altZdjecia: "Tractor unit in fog on an empty road (photo from the WellPlus catalogue)",
    tytul: "WellPlus tyre sizes",
    tekst:
      "All WellPlus tyres from the manufacturer’s 2023 catalogue. You will find the size on the tyre sidewall, e.g. 315/80\u00a0R22.5.",
  },
  model: {
    okruszki: "Breadcrumb",
    rozmiary: "Sizes",
    bieznikNa: (osNa) => `Tread pattern for ${osNa}`,
    zdanie: (zastosowanieDo) => `WellPlus truck tyre ${zastosowanieDo}.`,
    kafle: { rozmiary: "Sizes", obrecze: "Rims", os: "Axle", oznaczenia: "Markings" },
    cechy: "Features",
    zdjecie: {
      regionalne: "Tractor unit with semi-trailer on a road at dusk",
      "on-off": "Tipper truck on a gravel construction site at dusk",
    },
    rozmiaryTytul: (nazwa) => `${nazwa} sizes`,
    wersje: (pozycji) => `${pozycji}: the same size may come in several PR and load index versions`,
    inne: "Other models",
  },
};
