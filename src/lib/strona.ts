// Stałe strony. Dane kontaktowe ze starej strony well-plus.pl (2023), adres jak w stopce chmal.pl.
export const STRONA = {
  url: "https://well-plus.pl",
  nazwa: "WellPlus",
};

/** „Gdzie kupić” (decyzja Dawida 13.12): portal B2B grupy dla firm, sklep internetowy dla klientów indywidualnych
 * (kategoria opon ciężarowych; marki WellPlus i MÄXX są w jej filtrach, sprawdzone 2026-12-13). */
export const SKLEPY = {
  firmy: "https://oponyipc.pl/",
  indywidualni: "https://zielonaopona.pl/opony?typ=15",
};

export const IMPORTER = {
  nazwa: "Hurtownia Ogumienia i Szyb Chmal sp.j.",
  /** Do tekstu na stronie: bez łamania po „i” i przed „sp.j.” (we wszystkich językach); `nazwa` do danych strukturalnych. */
  nazwaWTekscie: "Hurtownia Ogumienia i\u00a0Szyb Chmal\u00a0sp.j.",
  nazwaKrotka: "Hurtownia Chmal",
  ulica: "ul. Gospodarcza 11",
  kodMiasto: "68-200 Żary",
  kod: "68-200",
  miasto: "Żary",
  telefony: [
    { wyswietl: "+48 68 479 22 22", href: "tel:+48684792222", opis: "stacjonarny" },
    { wyswietl: "+48 600 931 000", href: "tel:+48600931000", opis: "komórkowy" },
  ],
  email: "wellplus@chmal.pl",
  www: "https://chmal.pl",
  mapa: "https://www.google.com/maps/search/?api=1&query=Gospodarcza%2011%2C%2068-200%20%C5%BBary",
};

export const KATALOG_PDF = {
  href: "/katalog/wellplus-katalog-2023.pdf",
  opis: "Katalog producenta 2023 (PDF, po angielsku)",
};
