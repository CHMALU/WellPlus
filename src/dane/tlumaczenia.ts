// Tłumaczenia danych opon (en, de). Liczby i oznaczenia (indeksy, klasy UE, dB, mm) są tylko w modele.ts.
// Cechy en: punkty z katalogu producenta 2023 (public/katalog/wellplus-katalog-2023.pdf, s. 2–7, po angielsku),
// z poprawioną pisownią i z tymi samymi pominięciami co pl (bez zdań o niskim oporze toczenia i oszczędności paliwa:
// etykieta UE tych modeli tego nie potwierdza). Cechy de: tłumaczenie z en. Do przejrzenia przez native speakera
// z branży (decyzja Dawida, docs/design/kierunek.md).
import type { Jezyk, JezykObcy } from "@/i18n/jezyki";
import type { Model, Os, Zastosowanie } from "./modele";
import { OS_NA, OS_NAZWA, ZASTOSOWANIE_DO, ZASTOSOWANIE_NAZWA } from "./modele";

const CECHY: Record<string, Record<JezykObcy, string[]>> = {
  "power-s": {
    en: [
      "Multi-angle grooves for better tread rigidity and lower rolling noise.",
      "Sipes on the tread for better wet grip and snow braking performance.",
      "Optimised rib width for even wear.",
      "Upgraded tread compound for high mileage.",
    ],
    de: [
      "Mehrwinklige Rillen für höhere Profilsteifigkeit und geringeres Abrollgeräusch.",
      "Lamellen im Profil verbessern die Nasshaftung und das Bremsen auf Schnee.",
      "Optimierte Rippenbreite für gleichmäßigen Abrieb.",
      "Weiterentwickelte Laufflächenmischung für hohe Laufleistung.",
    ],
  },
  "power-d": {
    en: [
      "Upgraded 3D sipes for better wet grip and tread rigidity.",
      "Carefully designed lateral grooves for even wear and low rolling noise.",
      "Directional tread pattern with specially designed sipes for reliable traction on wet ground and snow.",
      "New tread compound for high mileage.",
    ],
    de: [
      "Weiterentwickelte 3D-Lamellen für bessere Nasshaftung und höhere Profilsteifigkeit.",
      "Sorgfältig gestaltete Querrillen für gleichmäßigen Abrieb und geringes Abrollgeräusch.",
      "Laufrichtungsgebundenes Profil mit speziellen Lamellen für zuverlässige Traktion auf nassem Untergrund und Schnee.",
      "Neue Laufflächenmischung für hohe Laufleistung.",
    ],
  },
  "power-t": {
    en: [
      "Wide-base single tyre for highway transport.",
      "High-strength steel belt construction strengthens the casing and increases load capacity.",
      "Highly wear-resistant tread compound for longer tread life.",
      "Reinforced shoulders.",
      "Crown grooves for better heat dissipation.",
    ],
    de: [
      "Breiter Einzelreifen (Wide Base) für den Straßengüterverkehr.",
      "Gürtel aus hochfestem Stahl stärkt die Karkasse und erhöht die Tragfähigkeit.",
      "Besonders abriebfeste Laufflächenmischung für eine längere Lebensdauer des Profils.",
      "Verstärkte Reifenschultern.",
      "Rillen in der Profilmitte für bessere Wärmeableitung.",
    ],
  },
  "power-a": {
    en: [
      "Tread pattern designed for traction and even wear.",
      "Reinforced casing for better handling and a stable footprint.",
      "Wear-resistant compound and low void ratio for greater mileage.",
      "Zigzag grooves improve traction.",
    ],
    de: [
      "Auf Traktion und gleichmäßigen Abrieb ausgelegtes Profil.",
      "Verstärkte Karkasse für besseres Handling und eine stabile Aufstandsfläche.",
      "Abriebfeste Mischung und geringer Negativanteil für höhere Laufleistung.",
      "Zickzack-Rillen verbessern die Traktion.",
    ],
  },
  "power-d-plus": {
    en: [
      "Reinforced bead for higher load capacity.",
      "High-tensile casing and belt package.",
      "Wear-, chip- and cut-resistant compound for long mileage.",
      "Massive tread blocks with lock bars protect against stone damage and cuts.",
      "Widened tread with a specially designed pattern for reliable traction.",
    ],
    de: [
      "Verstärkter Wulst für höhere Tragfähigkeit.",
      "Karkasse und Gürtelpaket mit hoher Zugfestigkeit.",
      "Abrieb-, ausbruch- und schnittfeste Gummimischung für hohe Laufleistung.",
      "Massive Profilblöcke mit Verbindungsstegen schützen vor Steinen und Schnitten.",
      "Verbreiterte Lauffläche mit speziellem Profil für zuverlässige Traktion.",
    ],
  },
};

/** Warianty bieżnika (katalog: „3 Grooves”, „5 Blocks”). Klucz: wartość z modele.ts. */
const WARIANT: Record<string, Record<JezykObcy, string>> = {
  "3 rowki": { en: "3 grooves", de: "3 Rillen" },
  "4 rowki": { en: "4 grooves", de: "4 Rillen" },
  "5 bloków": { en: "5 blocks", de: "5 Blöcke" },
  "6 bloków": { en: "6 blocks", de: "6 Blöcke" },
};

export interface OpisDanych {
  /** Nazwa osi: „oś prowadząca”, „steer axle”, „Lenkachse”. */
  os: Record<Os, string>;
  /** Po „na”/„for”/„für”: „oś prowadzącą”, „the steer axle”, „die Lenkachse”. */
  osNa: Record<Os, string>;
  /** Wartość w kafelku „Oś”: „prowadząca”, „steer”, „Lenkachse”. */
  osKrotko: Record<Os, string>;
  /** Rodzaj opony w tytule strony modelu (en/de): „steer axle truck tyre”. */
  typOpony: Record<Os, string>;
  /** Nazwa zastosowania (nagłówek grupy): „transport regionalny”. */
  zastosowanie: Record<Zastosowanie, string>;
  /** „opona … do transportu regionalnego”. */
  zastosowanieDo: Record<Zastosowanie, string>;
  cechy: (m: Model) => string[];
  wariant: (w: string | undefined) => string | undefined;
}

const bezOsi = (r: Record<Os, string>) =>
  Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.replace(/^oś /, "")])) as Record<Os, string>;

const PL: OpisDanych = {
  os: OS_NAZWA,
  osNa: OS_NA,
  osKrotko: bezOsi(OS_NAZWA),
  typOpony: {
    prowadząca: "opona na oś prowadzącą",
    napędowa: "opona na oś napędową",
    naczepa: "opona na naczepę",
    wszystkie: "opona na wszystkie osie",
  },
  zastosowanie: ZASTOSOWANIE_NAZWA,
  zastosowanieDo: ZASTOSOWANIE_DO,
  cechy: (m) => m.cechy,
  wariant: (w) => w,
};

const EN: OpisDanych = {
  os: { prowadząca: "steer axle", napędowa: "drive axle", naczepa: "trailer", wszystkie: "all positions" },
  osNa: { prowadząca: "the steer axle", napędowa: "the drive axle", naczepa: "trailers", wszystkie: "all positions" },
  osKrotko: { prowadząca: "steer", napędowa: "drive", naczepa: "trailer", wszystkie: "all positions" },
  typOpony: {
    prowadząca: "steer axle truck tyre",
    napędowa: "drive axle truck tyre",
    naczepa: "trailer tyre",
    wszystkie: "all-position truck tyre",
  },
  zastosowanie: { regionalne: "regional haulage", "on-off": "on- and off-road" },
  zastosowanieDo: { regionalne: "for regional haulage", "on-off": "for on- and off-road use" },
  cechy: (m) => CECHY[m.slug].en,
  wariant: (w) => (w ? WARIANT[w].en : w),
};

const DE: OpisDanych = {
  os: { prowadząca: "Lenkachse", napędowa: "Antriebsachse", naczepa: "Trailerachse", wszystkie: "alle Achsen" },
  osNa: { prowadząca: "die Lenkachse", napędowa: "die Antriebsachse", naczepa: "die Trailerachse", wszystkie: "alle Achsen" },
  osKrotko: { prowadząca: "Lenkachse", napędowa: "Antriebsachse", naczepa: "Trailerachse", wszystkie: "alle Achsen" },
  typOpony: {
    prowadząca: "LKW-Reifen für die Lenkachse",
    napędowa: "LKW-Reifen für die Antriebsachse",
    naczepa: "LKW-Reifen für die Trailerachse",
    wszystkie: "LKW-Reifen für alle Achsen",
  },
  zastosowanie: { regionalne: "Regionalverkehr", "on-off": "On- und Offroad" },
  zastosowanieDo: { regionalne: "für den Regionalverkehr", "on-off": "für den On- und Offroad-Einsatz" },
  cechy: (m) => CECHY[m.slug].de,
  wariant: (w) => (w ? WARIANT[w].de : w),
};

export const opisDanych = (j: Jezyk): OpisDanych => ({ pl: PL, en: EN, de: DE })[j];
