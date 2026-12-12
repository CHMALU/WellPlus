// Dane strukturalne (JSON-LD, schema.org) w języku strony. Tylko to, co widać na stronie i wynika z danych:
// bez ofert, cen i ocen (strona marki nic nie sprzedaje). Importer jest Organization z `brand`, nie producentem.
import type { Model } from "@/dane/modele";
import { opisDanych } from "@/dane/tlumaczenia";
import type { Jezyk } from "@/i18n/jezyki";
import { JEZYKI } from "@/i18n/jezyki";
import { GLOWNA, LISTA } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { adres } from "@/lib/seo";
import { IMPORTER, STRONA } from "@/lib/strona";

const MARKA = { "@type": "Brand", name: STRONA.nazwa, logo: `${STRONA.url}/logo.svg` };
const ID_WITRYNY = `${STRONA.url}/#witryna`;
const ID_IMPORTERA = `${STRONA.url}/#importer`;

/** Strona główna: WebSite (nazwa witryny w wynikach) + Organization importera z marką. */
export function jsonLdGlowna(j: Jezyk) {
  const t = slownik(j);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ID_WITRYNY,
        name: STRONA.nazwa,
        alternateName: "Well Plus",
        url: `${STRONA.url}/`,
        inLanguage: [...JEZYKI],
        publisher: { "@id": ID_IMPORTERA },
      },
      {
        "@type": "Organization",
        "@id": ID_IMPORTERA,
        name: IMPORTER.nazwa,
        description: t.meta.opisImportera,
        url: IMPORTER.www,
        email: IMPORTER.email,
        telephone: IMPORTER.telefony.map((x) => x.wyswietl),
        address: {
          "@type": "PostalAddress",
          streetAddress: IMPORTER.ulica,
          postalCode: IMPORTER.kod,
          addressLocality: IMPORTER.miasto,
          addressCountry: "PL",
        },
        brand: MARKA,
      },
    ],
  };
}

/** Strona modelu: Product (bez offers/review: nie ma ich na stronie) + BreadcrumbList jak widoczna ścieżka. */
export function jsonLdModel(j: Jezyk, m: Model) {
  const t = slownik(j);
  const s = { typ: "model", slug: m.slug } as const;
  const url = adres(j, s);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#produkt`,
        name: `${STRONA.nazwa} ${m.nazwa}`,
        brand: MARKA,
        category: t.meta.kategoria,
        description: opisDanych(j).cechy(m).join(" "),
        image: `${STRONA.url}/obrazy/${m.zdjecia[0].obraz}-800.webp`,
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: STRONA.nazwa, item: adres(j, GLOWNA) },
          { "@type": "ListItem", position: 2, name: t.model.rozmiary, item: adres(j, LISTA) },
          { "@type": "ListItem", position: 3, name: m.nazwa, item: url },
        ],
      },
    ],
  };
}

/** <script type="application/ld+json"> bez znaku „<” w treści (ochrona przed zamknięciem skryptu). */
export const skryptJsonLd = (dane: object) => ({ __html: JSON.stringify(dane).replace(/</g, "\\u003c") });
