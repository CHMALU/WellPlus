// Dane strukturalne (JSON-LD, schema.org) w języku strony. Tylko to, co widać na stronie i wynika z danych:
// bez ofert, cen i ocen (strona marki nic nie sprzedaje). Importer jest Organization z `brand`, nie producentem.
import type { Model } from "@/dane/modele";
import type { Artykul } from "@/dane/poradnik";
import { PORADNIK_TEKSTY } from "@/dane/poradnik";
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

/** Poradnik (lista): BreadcrumbList jak widoczna ścieżka. */
export function jsonLdPoradnik() {
  return {
    "@context": "https://schema.org",
    "@graph": [okruszkiPoradnika()],
  };
}

/** Artykuł poradnika: Article (bez dat: teksty nie są wpisami z datą) + BreadcrumbList. */
export function jsonLdArtykul(a: Artykul) {
  const url = adres("pl", { typ: "artykul", slug: a.slug });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#artykul`,
        headline: a.tytul,
        description: a.metaOpis,
        inLanguage: "pl",
        url,
        mainEntityOfPage: url,
        image: `${STRONA.url}/og/wellplus.png`,
        author: { "@type": "Organization", name: IMPORTER.nazwa, url: IMPORTER.www },
        publisher: { "@type": "Organization", name: IMPORTER.nazwa, url: IMPORTER.www },
      },
      okruszkiPoradnika(a),
    ],
  };
}

function okruszkiPoradnika(a?: Artykul) {
  const lista = [
    { "@type": "ListItem", position: 1, name: STRONA.nazwa, item: adres("pl", GLOWNA) },
    { "@type": "ListItem", position: 2, name: PORADNIK_TEKSTY.tytul, item: adres("pl", { typ: "poradnik" }) },
  ];
  if (a)
    lista.push({
      "@type": "ListItem",
      position: 3,
      name: a.tytul,
      item: adres("pl", { typ: "artykul", slug: a.slug }),
    });
  return { "@type": "BreadcrumbList", itemListElement: lista };
}

/** <script type="application/ld+json"> bez znaku „<” w treści (ochrona przed zamknięciem skryptu). */
export const skryptJsonLd = (dane: object) => ({ __html: JSON.stringify(dane).replace(/</g, "\\u003c") });
