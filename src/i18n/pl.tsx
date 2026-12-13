// Słownik pl: teksty strony z 2026-12 (przed wersjami językowymi) przeniesione bez zmian.
import type { Slownik } from "./slownik";

export const pl: Slownik = {
  meta: {
    tytul: "Opony ciężarowe WellPlus",
    opis: "Opony ciężarowe WellPlus na oś prowadzącą, napędową i naczepę: rozmiary, indeksy nośności i etykieta UE. Importer w Polsce: Hurtownia Ogumienia i Szyb Chmal w Żarach.",
    rozmiaryTytul: "Rozmiary opon ciężarowych",
    rozmiaryOpis:
      "Wszystkie rozmiary opon ciężarowych WellPlus w jednej tabeli: obręcze 17,5, 19,5 i 22,5 cala, indeksy nośności, głębokość bieżnika i etykieta UE.",
    rozmiaryOgTytul: "Rozmiary opon ciężarowych WellPlus",
    modelTytul: ({ nazwa, osNa }) => `${nazwa}, opona na ${osNa}`,
    modelOpis: ({ nazwa, osNa, zastosowanieDo, rozmiarow, zakres }) =>
      `${nazwa}: opona ciężarowa WellPlus na ${osNa} ${zastosowanieDo}. ${rozmiarow} (${zakres}) z indeksami i etykietą UE.`,
    kategoria: "Opony ciężarowe",
    opisImportera: "Importer opon ciężarowych WellPlus w Polsce.",
  },
  uklad: {
    przejdz: "Przejdź do treści",
    logo: "WellPlus, strona główna",
    nawigacja: "Główna",
    modele: "Modele",
    rozmiary: "Rozmiary",
    kontakt: "Kontakt",
    importer: "Importer",
    jezyk: "Język",
  },
  kotwice: {
    modele: "modele",
    kontakt: "kontakt",
    obrecz: "obrecz",
    legenda: "legenda",
    zastosowanie: { regionalne: "na-trase", "on-off": "na-budowe" },
  },
  stopka: {
    importer: "Importer:",
    kraj: "",
    mapa: "Mapa",
    wszystkieRozmiary: "Wszystkie rozmiary",
    stronaImportera: "Strona importera: chmal.pl",
  },
  katalog: {
    opis: "Katalog producenta 2023 (PDF, po angielsku)",
    krotko: "Katalog (PDF)",
    zrodlo: "Źródło danych:",
    wedlug: "Opis i\u00a0dane według",
    wedlugLink: "katalogu producenta 2023 (PDF)",
  },
  zdjecieKatalogu: "Zdjęcie z katalogu WellPlus 2023",
  altOpony: (nazwa, wariant) => `Opona WellPlus ${nazwa}${wariant ? `, bieżnik: ${wariant}` : ""}`,
  kontakt: {
    tytul: "Kontakt z importerem",
    tekst: (importer) => (
      <>
        Opony WellPlus sprowadza do Polski {importer} z&nbsp;Żar. Zadzwoń albo napisz: pomożemy dobrać bieżnik do osi
        i&nbsp;trasy.
      </>
    ),
    telefon: { stacjonarny: "stacjonarny", komórkowy: "komórkowy" },
    altSiedziba: "Budynek firmy Chmal przy ul. Gospodarczej w Żarach: hala serwisu z sześcioma bramami i biuro obsługi",
    mapa: "Pokaż na mapie Google",
    zapytaj: (nazwa) => `Zapytaj o\u00a0${nazwa}`,
    gdzieKupic: {
      tytul: "Gdzie kupić",
      firmy: ["Firmy:", "hurtowy portal B2B z\u00a0oponami ciężarowymi oponyipc.pl"],
      indywidualni: ["Klienci indywidualni:", "opony ciężarowe w\u00a0sklepie internetowym zielonaopona.pl"],
    },
  },
  legenda: {
    tytul: "Jak czytać oznaczenia",
    pozycje: [
      {
        dt: "315/80 R22.5",
        dd: "Szerokość opony 315\u00a0mm, wysokość profilu 80\u00a0% szerokości, budowa radialna (R), obręcz 22,5\u00a0cala.",
      },
      {
        dt: "156/150L (154/150M)",
        dd: "Indeks nośności dla koła pojedynczego i\u00a0bliźniaczego oraz symbol prędkości: 156\u00a0=\u00a04000\u00a0kg, 150\u00a0=\u00a03350\u00a0kg, L\u00a0=\u00a0do 120\u00a0km/h. W\u00a0nawiasie drugi dopuszczalny zestaw (M\u00a0=\u00a0do 130\u00a0km/h).",
      },
      {
        dt: "PR",
        dd: "Ply rating: umowna liczba warstw, czyli wytrzymałość karkasu w\u00a0danym rozmiarze.",
      },
      {
        dt: "Opór toczenia, przyczepność na mokrym, hałas",
        dd: "Wartości z\u00a0etykiety UE: klasy od A (najlepsza) do E oraz hałas zewnętrzny w\u00a0decybelach. Kreska oznacza, że katalog nie podaje wartości.",
      },
      {
        dt: "M+S i\u00a03PMSF",
        dd: "M+S: opona do błota i\u00a0śniegu. 3PMSF (płatek śniegu na tle góry): opona przeszła test przyczepności na śniegu.",
      },
    ],
  },
  tabela: {
    rozmiar: "Rozmiar",
    model: "Model",
    os: "Oś",
    pr: "PR",
    indeks: "Indeks nośności i\u00a0prędkości",
    bieznik: "Bieżnik",
    opor: "Opór toczenia",
    przyczepnosc: "Przyczepność na mokrym",
    halas: "Hałas",
    glebokosc: "Głębokość bieżnika",
    krotko: { opor: "Opór", mokry: "Na mokrym", halas: "Hałas", glebokosc: "Głębokość" },
    brakEU: "Katalog nie podaje etykiety UE",
    brakGlebokosci: " ani głębokości bieżnika",
    brakDanych: "brak danych",
    podpisModelu: (nazwa) => `Rozmiary opony WellPlus ${nazwa}`,
    podpisObreczy: (cale) => `Opony WellPlus na obręcz ${cale}`,
  },
  filtr: {
    os: "Oś",
    obrecz: "Obręcz",
    wszystkie: "wszystkie",
    obreczNaglowek: (cale) => `Obręcz ${cale}`,
    jakCzytac: "jak czytać oznaczenia",
    brakNaOs: "Brak rozmiarów na tę oś.",
  },
  glowna: {
    haslo: "Jeśli opony, to tylko",
    podtytul: "opony ciężarowe",
    altHero:
      "Czerwony ciągnik z naczepą na autostradzie, widziany przez wnętrze opony WellPlus POWER S (okładka katalogu 2023)",
    naJakaOs: "Na jaką oś?",
    szybkiWybor: { "power-s": "prowadząca", "power-d": "napędowa", "power-t": "naczepa", "power-a": "wszystkie osie" },
    lead: ({ bieznikow, rozmiarow, zakres, oznaczone, importer }) => (
      <>
        {bieznikow} na oś prowadzącą, napędową, naczepę i&nbsp;do jazdy w&nbsp;terenie, {rozmiarow} na obręcze {zakres}
        {oznaczone ? ", każdy z\u00a0oznaczeniami M+S i\u00a03PMSF" : ""}. Do Polski sprowadza je {importer} z&nbsp;Żar.
      </>
    ),
    dobierz: "Dobierz bieżnik",
    wszystkieRozmiary: "Wszystkie rozmiary",
    modeleTytul: "Bieżniki WellPlus",
    modeleOpis: (modeli) => `${modeli}, każdy na inną oś albo trasę. Wybierz oponę, żeby zobaczyć, do czego służy.`,
    panelOpis: ({ osNa, rozmiarow, zakres, oznaczenia }) =>
      `Opona na ${osNa}, ${rozmiarow} na obręcze ${zakres}, z\u00a0oznaczeniami ${oznaczenia}.`,
    oraz: " i\u00a0",
    rozmiaryIDane: (nazwa) => `Rozmiary i\u00a0dane ${nazwa}`,
    zastosowaniaTytul: "Na trasę i\u00a0na budowę",
    pokazBiezniki: (ile) => `Pokaż ${ile}`,
    pokazWszystkie: "Pokaż wszystkie",
    zastosowania: {
      regionalne: {
        alt: "Ciągnik siodłowy z naczepą na pustej drodze o zmierzchu (zdjęcie z katalogu WellPlus)",
        zdanie: "Bieżniki na oś prowadzącą, napędową i\u00a0naczepę do codziennych tras.",
      },
      "on-off": {
        alt: "Czerwona wywrotka na budowie, spod kół leci ziemia (zdjęcie z katalogu WellPlus)",
        zdanie: "Bieżniki na drogi i\u00a0teren budowy (w\u00a0katalogu: on&off road).",
      },
    },
    znajdzRozmiar: "Znajdź swój rozmiar",
    znajdzRozmiarTekst:
      "Rozmiar jest na boku opony, np. 315/80\u00a0R22.5. Po kliknięciu zobaczysz modele w\u00a0tym rozmiarze, z\u00a0indeksem nośności i\u00a0etykietą UE.",
    obrecz: (cale) => `Obręcz ${cale}`,
    tabelaWszystkich: "Tabela wszystkich rozmiarów",
  },
  lista: {
    altZdjecia: "Ciągnik siodłowy we mgle na pustej drodze (zdjęcie z katalogu WellPlus)",
    tytul: "Rozmiary opon WellPlus",
    tekst:
      "Wszystkie opony WellPlus z\u00a0katalogu producenta 2023. Rozmiar znajdziesz na boku opony, np. 315/80\u00a0R22.5.",
  },
  model: {
    okruszki: "Ścieżka",
    rozmiary: "Rozmiary",
    bieznikNa: (osNa) => `Bieżnik na ${osNa}`,
    zdanie: (zastosowanieDo) => `Opona ciężarowa WellPlus ${zastosowanieDo}.`,
    kafle: { rozmiary: "Rozmiary", obrecze: "Obręcze", os: "Oś", oznaczenia: "Oznaczenia" },
    cechy: "Cechy",
    zdjecie: {
      regionalne: "Ciągnik siodłowy z naczepą na drodze o zmierzchu",
      "on-off": "Wywrotka na żwirowym placu budowy o zmierzchu",
    },
    rozmiaryTytul: (nazwa) => `Rozmiary ${nazwa}`,
    wersje: (pozycji) => `${pozycji}: ten sam rozmiar bywa w\u00a0kilku wersjach PR i\u00a0indeksu`,
    inne: "Inne modele",
  },
};
