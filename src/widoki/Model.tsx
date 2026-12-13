import Link from "next/link";
import type { Metadata } from "next";
import type { Model as ModelOpony, Zastosowanie } from "@/dane/modele";
import { MODELE } from "@/dane/modele";
import { ARTYKULY, PORADNIK_TEKSTY } from "@/dane/poradnik";
import { opisDanych } from "@/dane/tlumaczenia";
import { Obraz } from "@/components/Obraz";
import { OponaNaKole } from "@/components/OponaNaKole";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { Legenda } from "@/components/Legenda";
import { Kontakt } from "@/components/Kontakt";
import { Strona } from "@/components/Strona";
import type { Jezyk } from "@/i18n/jezyki";
import { GLOWNA, LISTA, sciezka } from "@/i18n/sciezki";
import { slownik } from "@/i18n/slownik";
import { jsonLdModel, skryptJsonLd } from "@/lib/daneStrukturalne";
import { porzadekRozmiarow, pozycji, rozmiarow, zakresObreczy } from "@/lib/format";
import { metadaneStrony } from "@/lib/seo";
import { KATALOG_PDF, STRONA } from "@/lib/strona";
import { typografia } from "@/lib/typografia";
import { tekstyTabeli } from "@/widoki/Rozmiary";

const ZDJECIE_ZASTOSOWANIA: Record<Zastosowanie, string> = {
  regionalne: "trasa-zmierzch",
  "on-off": "budowa-zmierzch",
};

/** Metadane strony modelu w języku `j`. */
export function metadaneModelu(j: Jezyk, m: ModelOpony): Metadata {
  const t = slownik(j);
  const d = opisDanych(j);
  const os = { nazwa: m.nazwa, osNa: d.osNa[m.os], typOpony: d.typOpony[m.os] };
  return metadaneStrony(
    j,
    { typ: "model", slug: m.slug },
    {
      tytul: t.meta.modelTytul(os),
      opis: t.meta.modelOpis({
        ...os,
        zast: m.zastosowanie,
        zastosowanieDo: d.zastosowanieDo[m.zastosowanie],
        rozmiarow: rozmiarow(m.rozmiary, j),
        // Bez U+2060 (blokada łamania z zakresObreczy): w meta i OG nic nie daje, a podglądy potrafią go pokazać.
        zakres: zakresObreczy(m.rozmiary, j).replaceAll("\u2060", ""),
      }),
      tytulOg: `${STRONA.nazwa} ${m.nazwa}`,
    },
  );
}

/** Strona modelu (pl: /opony-ciezarowe/power-s, en: /en/truck-tyres/power-s, de: /de/lkw-reifen/power-s). */
export function Model({ j, m }: { j: Jezyk; m: ModelOpony }) {
  const t = slownik(j);
  const d = opisDanych(j);
  const typo = typografia(j);
  const zWariantem = m.rozmiary.some((r) => r.wariant);
  const wiersze = [...m.rozmiary]
    .sort((a, b) => porzadekRozmiarow(a.rozmiar, b.rozmiar))
    .map((r) => ({ ...r, wariant: d.wariant(r.wariant) }));
  const inne = MODELE.filter((x) => x.slug !== m.slug);
  const zdjecie = ZDJECIE_ZASTOSOWANIA[m.zastosowanie];
  return (
    <Strona>
      <script type="application/ld+json" dangerouslySetInnerHTML={skryptJsonLd(jsonLdModel(j, m))} />
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <nav aria-label={t.model.okruszki} className="pt-4 text-maly text-cichy">
          <Link href={sciezka(j, GLOWNA)} className="hover:underline">
            WellPlus
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={sciezka(j, LISTA)} className="hover:underline">
            {t.model.rozmiary}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{m.nazwa}</span>
        </nav>

        <div className="grid gap-10 pt-6 pb-14 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-14 md:pt-10 md:pb-20">
          <div>
            <p className="flex items-center gap-3 font-marka font-medium">
              <span aria-hidden="true" className="h-6 w-1 rounded-pigulka bg-marka" />
              {t.model.bieznikNa(d.osNa[m.os])}
            </p>
            <h1 className="mt-3 text-tytul leading-[0.95] tracking-[-0.03em] text-marka">{m.nazwa}</h1>
            <p className="mt-4 text-wiekszy">{t.model.zdanie(d.zastosowanieDo[m.zastosowanie])}</p>
            <dl className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                [t.model.kafle.rozmiary, String(new Set(m.rozmiary.map((r) => r.rozmiar)).size)],
                [t.model.kafle.obrecze, zakresObreczy(m.rozmiary, j)],
                [t.model.kafle.os, d.osKrotko[m.os]],
                [t.model.kafle.oznaczenia, [m.mPlusS && "M+S", m.pmsf && "3PMSF"].filter(Boolean).join(", ")],
              ].map(([nazwa, wartosc]) => (
                <div key={nazwa} className="rounded-pole bg-tint px-4 py-3">
                  <dt className="text-maly text-cichy">{nazwa}</dt>
                  <dd className="font-marka font-medium">{wartosc}</dd>
                </div>
              ))}
            </dl>
            <h2 className="sr-only">{t.model.cechy}</h2>
            <ul className="mt-7 max-w-[60ch] space-y-3">
              {d.cechy(m).map((c) => (
                <li key={c} className="relative pl-6">
                  <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-2.5 rounded-pigulka bg-marka" />
                  {typo(c)}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-maly text-cichy">
              {t.katalog.wedlug}{" "}
              <a href={KATALOG_PDF.href} className="underline underline-offset-2 hover:text-tekst">
                {t.katalog.wedlugLink}
              </a>
              .
            </p>
          </div>
          <div className="max-md:order-first">
            <OponaNaKole j={j} m={m} priorytet />
          </div>
        </div>
      </div>

      {/* Zdjęcie z katalogu dla zastosowania modelu: pas z zaokrąglonymi rogami, nachodzi na sekcję tabeli. */}
      <div className="mx-auto max-w-strona px-5 md:px-8">
        <figure className="wejscie relative overflow-hidden rounded-karta">
          <Obraz
            nazwa={zdjecie}
            alt={t.model.zdjecie[m.zastosowanie]}
            sizes="(min-width: 76rem) 72rem, 96vw"
            className="h-44 w-full object-cover sm:h-64 md:h-80"
          />
          <figcaption className="absolute bottom-3 left-4 rounded-pigulka bg-noc/75 px-3 py-1 text-maly text-noc-tekst">
            {t.zdjecieKatalogu}
          </figcaption>
        </figure>
      </div>

      <section aria-labelledby="rozmiary" className="-mt-16 bg-tint pt-28 pb-14 md:-mt-24 md:pt-36">
        <div className="mx-auto max-w-strona px-5 md:px-8">
          <h2 id="rozmiary" className="text-naglowek">
            {t.model.rozmiaryTytul(m.nazwa)}
          </h2>
          <p className="mt-2 mb-6 text-cichy">
            {rozmiarow(m.rozmiary, j)}
            {wiersze.length > new Set(wiersze.map((r) => r.rozmiar)).size &&
              `, ${t.model.wersje(pozycji(wiersze.length, j))}`}
            .
          </p>
          <div className="lg:rounded-karta lg:bg-bialy lg:px-7 lg:py-5">
            <TabelaRozmiarow
              j={j}
              t={tekstyTabeli(j)}
              wiersze={wiersze}
              podpis={t.tabela.podpisModelu(m.nazwa)}
              zWariantem={zWariantem}
            />
          </div>
          <div className="mt-6 rounded-karta bg-bialy p-6 md:p-8">
            <Legenda j={j} />
          </div>

          <nav aria-labelledby="inne" className="wejscie pt-14">
            <h2 id="inne" className="text-naglowek">
              {t.model.inne}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {inne.map((x) => (
                <li key={x.slug}>
                  <Link
                    href={sciezka(j, { typ: "model", slug: x.slug })}
                    className="group flex h-full items-center gap-4 rounded-karta bg-bialy p-3 pr-4 hover:-translate-y-1 hover:shadow-karta"
                  >
                    <span className="relative flex h-24 w-16 shrink-0 items-end justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2 rounded-full bg-tint"
                      />
                      <Obraz
                        nazwa={x.zdjecia[0].obraz}
                        alt=""
                        sizes="4rem"
                        className="relative h-full w-auto max-w-none"
                      />
                    </span>
                    <span>
                      <span className="block font-marka font-medium whitespace-nowrap text-marka group-hover:underline">
                        {x.nazwa}
                      </span>
                      <span className="block text-maly text-cichy">{d.os[x.os]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Poradnik jest tylko po polsku: artykuły, które opisują ten model. */}
          {j === "pl" && ARTYKULY.some((a) => a.modele.includes(m.slug)) && (
            <nav aria-labelledby="z-poradnika" className="wejscie pt-14">
              <h2 id="z-poradnika" className="text-naglowek">
                {PORADNIK_TEKSTY.naStronieModelu}
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {ARTYKULY.filter((a) => a.modele.includes(m.slug)).map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={sciezka("pl", { typ: "artykul", slug: a.slug })}
                      className="group block h-full rounded-karta bg-bialy p-5 hover:-translate-y-1 hover:shadow-karta md:p-6"
                    >
                      <span className="block font-marka text-[1.25rem] leading-tight font-medium group-hover:text-marka group-hover:underline">
                        {a.tytul}
                      </span>
                      <span className="mt-2 block text-cichy">{a.lead}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>

      <Kontakt j={j} tytul={t.kontakt.zapytaj(m.nazwa)} tlo="papier" />
    </Strona>
  );
}
