// Języki strony. pl bez prefiksu w adresie (adresy z 2023 i przekierowania 301 bez zmian), en i de pod /en, /de.
export const JEZYKI = ["pl", "en", "de"] as const;
export type Jezyk = (typeof JEZYKI)[number];
/** Języki w segmencie [lang] (app/[lang]). */
export const JEZYKI_OBCE = ["en", "de"] as const;
export type JezykObcy = (typeof JEZYKI_OBCE)[number];

export const czyJezykObcy = (x: string): x is JezykObcy => (JEZYKI_OBCE as readonly string[]).includes(x);

export const LOKALE: Record<Jezyk, { intl: string; og: string; nazwa: string }> = {
  pl: { intl: "pl-PL", og: "pl_PL", nazwa: "Polski" },
  en: { intl: "en-GB", og: "en_GB", nazwa: "English" },
  de: { intl: "de-DE", og: "de_DE", nazwa: "Deutsch" },
};

/** Wersja dla przeglądarek w innych językach (hreflang x-default). Tymczasowo en, decyzja Dawida. */
export const X_DEFAULT: Jezyk = "en";
