// Słownik de (Sie-Form). Terminy branżowe: Lenkachse, Antriebsachse, Trailerachse, „alle Achsen” (nie Allposition), Regionalverkehr,
// On-/Offroad, Lastindex, Geschwindigkeitsindex, EU-Reifenlabel (Rollwiderstand, Nasshaftung, externes Rollgeräusch),
// Profiltiefe. Tłumaczone z en (katalog producenta jest po angielsku). Do przejrzenia przez native speakera z branży.
import type { Slownik } from "./slownik";

const W: Record<"regionalne" | "on-off", string> = {
  regionalne: "im Regionalverkehr",
  "on-off": "im On- und Offroad-Einsatz",
};

export const de: Slownik = {
  meta: {
    tytul: "WellPlus-LKW-Reifen",
    opis: "WellPlus-LKW-Reifen für Lenk-, Antriebs- und Trailerachse: Größen, Lastindizes und EU-Reifenlabel. Importeur in Polen: Hurtownia Ogumienia i Szyb Chmal, Żary.",
    rozmiaryTytul: "LKW-Reifengrößen",
    rozmiaryOpis:
      "Alle Größen der WellPlus-LKW-Reifen in einer Tabelle: 17,5-, 19,5- und 22,5-Zoll-Felgen, Lastindizes, Profiltiefe und EU-Reifenlabel.",
    rozmiaryOgTytul: "WellPlus-LKW-Reifengrößen",
    modelTytul: ({ nazwa, typOpony }) => `${nazwa} – ${typOpony}`,
    modelOpis: ({ nazwa, typOpony, zast, rozmiarow, zakres }) =>
      `${nazwa}: WellPlus-${typOpony} ${W[zast]}. ${rozmiarow} (${zakres}) mit Lastindex und EU-Reifenlabel.`,
    kategoria: "LKW-Reifen",
    opisImportera: "Importeur der WellPlus-LKW-Reifen in Polen.",
  },
  uklad: {
    przejdz: "Zum Inhalt springen",
    logo: "WellPlus, Startseite",
    nawigacja: "Hauptmenü",
    modele: "Modelle",
    rozmiary: "Größen",
    kontakt: "Kontakt",
    importer: "Importeur",
    jezyk: "Sprache",
  },
  kotwice: {
    modele: "modelle",
    kontakt: "kontakt",
    obrecz: "felge",
    legenda: "legende",
    zastosowanie: { regionalne: "regionalverkehr", "on-off": "on-offroad" },
  },
  stopka: {
    importer: "Importeur:",
    kraj: ", Polen",
    mapa: "Karte",
    wszystkieRozmiary: "Alle Größen",
    stronaImportera: "Website des Importeurs: chmal.pl",
  },
  katalog: {
    opis: "Herstellerkatalog 2023 (PDF, auf Englisch)",
    krotko: "Katalog (PDF)",
    zrodlo: "Datenquelle:",
    wedlug: "Beschreibung und Daten laut",
    wedlugLink: "Herstellerkatalog 2023 (PDF)",
  },
  zdjecieKatalogu: "Foto aus dem WellPlus-Katalog 2023",
  altOpony: (nazwa, wariant) => `WellPlus-Reifen ${nazwa}${wariant ? `, Profil: ${wariant}` : ""}`,
  kontakt: {
    tytul: "Kontakt zum Importeur",
    tekst: (importer) => (
      <>
        Importeur der WellPlus-Reifen in Polen ist die {importer} in Żary. Sie erreichen den Importeur telefonisch oder
        per E-Mail.
      </>
    ),
    telefon: { stacjonarny: "Festnetz", komórkowy: "Mobil" },
    altSiedziba: "Firmengebäude von Chmal in der ul. Gospodarcza in Żary: Servicehalle mit sechs Toren und Kundenbüro",
    mapa: "Auf Google Maps anzeigen",
    zapytaj: (nazwa) => `Fragen zu ${nazwa}`,
    gdzieKupic: {
      tytul: "Bezugsquellen",
      firmy: ["Gewerbekunden:", "oponyipc.pl, B2B-Großhandelsportal"],
      indywidualni: ["Privatkunden:", "zielonaopona.pl, Onlineshop mit LKW-Reifen"],
      jezykStron: "Beide Websites sind auf Polnisch.",
    },
  },
  legenda: {
    tytul: "So lesen Sie die Kennzeichnung",
    pozycje: [
      {
        dt: "315/80 R22.5",
        dd: "Reifenbreite 315\u00a0mm, Querschnittsverhältnis 80\u00a0% (Flankenhöhe in Prozent der Breite), Radialbauweise (R), Felgendurchmesser 22,5\u00a0Zoll.",
      },
      {
        dt: "156/150L (154/150M)",
        dd: "Lastindex für Einzel- und Zwillingsbereifung sowie Geschwindigkeitsindex: 156\u00a0=\u00a04.000\u00a0kg, 150\u00a0=\u00a03.350\u00a0kg, L\u00a0=\u00a0bis 120\u00a0km/h. In Klammern die alternative Betriebskennung (M\u00a0=\u00a0bis 130\u00a0km/h).",
      },
      {
        dt: "PR",
        dd: "Ply Rating: nominelle Lagenzahl als Maß für die Festigkeit der Karkasse in der jeweiligen Größe.",
      },
      {
        dt: "Rollwiderstand, Nasshaftung, Rollgeräusch",
        dd: "Werte vom EU-Reifenlabel: Klassen von A (beste) bis E sowie externes Rollgeräusch in Dezibel. Ein Strich bedeutet, dass der Katalog keinen Wert angibt.",
      },
      {
        dt: "M+S und 3PMSF",
        dd: "M+S: Matsch und Schnee. 3PMSF (Alpine-Symbol, Bergpiktogramm mit Schneeflocke): Der Reifen hat eine Traktionsprüfung auf Schnee bestanden.",
      },
    ],
  },
  tabela: {
    rozmiar: "Größe",
    model: "Modell",
    os: "Achse",
    pr: "PR",
    indeks: "Last- und Geschwindigkeits\u00adindex",
    bieznik: "Profil",
    opor: "Roll\u00adwiderstand",
    przyczepnosc: "Nass\u00adhaftung",
    halas: "Rollgeräusch",
    glebokosc: "Profil\u00adtiefe",
    krotko: { opor: "Rollwid.", mokry: "Nasshaftung", halas: "Rollgeräusch", glebokosc: "Profiltiefe" },
    brakEU: "Der Katalog nennt keine Werte des EU-Reifenlabels",
    brakGlebokosci: " und keine Profiltiefe",
    brakDanych: "keine Angabe",
    podpisModelu: (nazwa) => `Größen des WellPlus ${nazwa}`,
    podpisObreczy: (cale) => `WellPlus-Reifen für ${cale}-Felgen`,
  },
  filtr: {
    os: "Achse",
    obrecz: "Felge",
    wszystkie: "alle",
    obreczNaglowek: (cale) => `Felge ${cale}`,
    jakCzytac: "Kennzeichnung erklärt",
    brakNaOs: "Keine Größen für diese Achse.",
  },
  glowna: {
    haslo: "Wenn Reifen, dann nur",
    podtytul: "LKW-Reifen",
    altHero:
      "Roter Sattelzug auf der Autobahn, gesehen durch das Innere eines WellPlus-Reifens POWER S (Titelbild des Katalogs 2023)",
    naJakaOs: "Für welche Achse?",
    szybkiWybor: {
      "power-s": "Lenkachse",
      "power-d": "Antriebsachse",
      "power-t": "Trailerachse",
      "power-a": "alle Achsen",
    },
    lead: ({ bieznikow, rozmiarow, zakres, oznaczone, importer }) => (
      <>
        {bieznikow} für Lenk-, Antriebs- und Trailerachse sowie für den Geländeeinsatz, {rozmiarow} für Felgen {zakres}
        {oznaczone ? ", alle mit M+S und 3PMSF" : ""}. Importeur in Polen ist die {importer} in Żary.
      </>
    ),
    dobierz: "Profil wählen",
    wszystkieRozmiary: "Alle Größen",
    modeleTytul: "WellPlus-Profile",
    modeleOpis: (modeli) =>
      `${modeli}, jedes für eine andere Achse oder einen anderen Einsatzbereich. Wählen Sie einen Reifen, um zu sehen, wofür er gedacht ist.`,
    panelOpis: ({ osNa, rozmiarow, zakres, oznaczenia }) =>
      `Reifen für ${osNa}, ${rozmiarow} für Felgen ${zakres}, mit Kennzeichnung ${oznaczenia}.`,
    oraz: " und ",
    rozmiaryIDane: (nazwa) => `Größen und Daten zum ${nazwa}`,
    zastosowaniaTytul: "Für Straße und Baustelle",
    pokazBiezniki: (ile) => `${ile} anzeigen`,
    pokazWszystkie: "Alle anzeigen",
    zastosowania: {
      regionalne: {
        alt: "Sattelzug auf leerer Straße in der Abenddämmerung (Foto aus dem WellPlus-Katalog)",
        zdanie: "Profile für Lenk-, Antriebs- und Trailerachse im täglichen Einsatz.",
      },
      "on-off": {
        alt: "Roter Kipper auf der Baustelle, unter den Rädern fliegt Erde (Foto aus dem WellPlus-Katalog)",
        zdanie: "On/Off-Road-Profile für Straße und Baustelle.",
      },
    },
    znajdzRozmiar: "Finden Sie Ihre Größe",
    znajdzRozmiarTekst:
      "Die Größe steht auf der Reifenflanke, z.\u00a0B. 315/80\u00a0R22.5. Ein Klick auf die Größe zeigt die Modelle in dieser Größe mit Lastindex und EU-Reifenlabel.",
    obrecz: (cale) => `Felge ${cale}`,
    tabelaWszystkich: "Tabelle aller Größen",
  },
  lista: {
    altZdjecia: "Sattelzugmaschine im Nebel auf leerer Straße (Foto aus dem WellPlus-Katalog)",
    tytul: "WellPlus-Reifengrößen",
    tekst:
      "Alle WellPlus-Reifen aus dem Herstellerkatalog 2023. Die Größe steht auf der Reifenflanke, z.\u00a0B. 315/80\u00a0R22.5.",
  },
  model: {
    okruszki: "Navigationspfad",
    rozmiary: "Größen",
    bieznikNa: (osNa) => `Profil für ${osNa}`,
    zdanie: (zastosowanieDo) => `WellPlus-LKW-Reifen ${zastosowanieDo}.`,
    kafle: { rozmiary: "Größen", obrecze: "Felgen", os: "Achse", oznaczenia: "Kennzeichnung" },
    cechy: "Eigenschaften",
    zdjecie: {
      regionalne: "Sattelzug auf der Straße in der Abenddämmerung",
      "on-off": "Kipper auf einer Schotterbaustelle in der Abenddämmerung",
    },
    rozmiaryTytul: (nazwa) => `Größen des ${nazwa}`,
    wersje: (pozycji) => `${pozycji}: Dieselbe Größe gibt es teils in mehreren PR- und Indexvarianten`,
    inne: "Weitere Modelle",
  },
};
