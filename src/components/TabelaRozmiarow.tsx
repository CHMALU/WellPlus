import Link from "next/link";
import type { Model, Os, Rozmiar } from "@/dane/modele";
import { KlasaEU } from "@/components/KlasaEU";
import { rozszyfruj } from "@/dane/indeksy";
import type { Jezyk } from "@/i18n/jezyki";
import { sciezka } from "@/i18n/sciezki";
import type { Slownik } from "@/i18n/slownik";
import { glebokosc, halas, kotwicaRozmiaru, pokazRozmiar } from "@/lib/format";

type Wiersz = Rozmiar & { model?: Model };

/** Teksty tabeli w języku strony (bez funkcji: tabela jest też w komponencie klienta KatalogRozmiarow). */
export type TekstyTabeli = Omit<Slownik["tabela"], "podpisModelu" | "podpisObreczy"> & { osy: Record<Os, string> };

// Desktop: zwykła tabela, table-fixed + colgroup, żeby kolumny stały równo we wszystkich tabelach obręczy.
// Telefon i tablet (poniżej lg; przy 768–975 px kolumny tabeli wymuszały poziome przewijanie strony): każdy wiersz
// to siatka 4 kolumn z jawnie ustawionymi komórkami; etykiety z data-l.
// Role ARIA trzymają semantykę tabeli, gdy CSS zmienia display (Safari ją gubi).
const KOM = "lg:py-2.5 lg:pr-4 lg:align-top";
const ETYK =
  "max-lg:before:block max-lg:before:text-maly max-lg:before:text-cichy max-lg:before:content-[attr(data-l)]";

/**
 * Tabela rozmiarów. `zModelem` dodaje kolumny modelu i osi (strona wszystkich rozmiarów), `zWariantem` kolumnę
 * wariantu bieżnika (wartość już w języku strony), `kotwice` nadaje pierwszemu wierszowi każdego rozmiaru id do
 * linków ze strony głównej.
 */
export function TabelaRozmiarow({
  j,
  t,
  wiersze,
  podpis,
  zModelem = false,
  zWariantem = false,
  kotwice = false,
}: {
  j: Jezyk;
  t: TekstyTabeli;
  wiersze: Wiersz[];
  podpis: string;
  zModelem?: boolean;
  zWariantem?: boolean;
  kotwice?: boolean;
}) {
  const byly = new Set<string>();
  return (
    <table
      role="table"
      className="w-full border-collapse text-left font-dane text-tabela tabular-nums max-lg:block lg:table-fixed"
    >
      <caption className="sr-only">{podpis}</caption>
      <colgroup>
        <col className="lg:w-[9.5rem]" />
        {zModelem && <col className="lg:w-[7.5rem]" />}
        {zModelem && <col className="lg:w-[9rem]" />}
        <col className="lg:w-[4.5rem]" />
        <col />
        {zWariantem && <col className="lg:w-[6.5rem]" />}
        <col className="lg:w-[7rem]" />
        <col className="lg:w-[7rem]" />
        <col className="lg:w-[5rem]" />
        <col className="lg:w-[6.5rem]" />
      </colgroup>
      <thead role="rowgroup" className="max-lg:sr-only">
        <tr role="row" className="border-b-2 border-tekst align-bottom text-maly font-semibold">
          <th role="columnheader" scope="col" className="py-2 pr-4">
            {t.rozmiar}
          </th>
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              {t.model}
            </th>
          )}
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              {t.os}
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4">
            {t.pr}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            {t.indeks}
          </th>
          {zWariantem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              {t.bieznik}
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4">
            {t.opor}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            {t.przyczepnosc}
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 text-right">
            {t.halas}
          </th>
          <th role="columnheader" scope="col" className="py-2 text-right">
            {t.glebokosc}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-lg:block max-lg:border-t-2 max-lg:border-tekst">
        {wiersze.map((r, i) => {
          const id = kotwice && !byly.has(r.rozmiar) ? kotwicaRozmiaru(r.rozmiar) : undefined;
          byly.add(r.rozmiar);
          const opis = rozszyfruj(r.indeks, j);
          const brakEU = !r.opor && !r.przyczepnosc && r.halas == null;
          return (
            <tr
              key={i}
              id={id}
              role="row"
              className="scroll-mt-4 border-b border-linia last:border-b-0 hover:bg-tlo-2 target:bg-bialy target:outline target:outline-1 target:outline-tekst lg:scroll-mt-40 max-lg:grid max-lg:grid-cols-4 max-lg:gap-x-3 max-lg:gap-y-1.5 max-lg:py-3.5 max-lg:last:border-b"
            >
              <th
                role="rowheader"
                scope="row"
                className={`${KOM} font-semibold whitespace-nowrap max-lg:col-span-2 max-lg:text-wiekszy`}
              >
                {pokazRozmiar(r.rozmiar)}
              </th>
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-lg:col-span-2 max-lg:text-right`}>
                  <Link href={sciezka(j, { typ: "model", slug: r.model.slug })} className="font-semibold text-marka hover:underline">
                    {r.model.nazwa}
                  </Link>
                  {/* Na telefonie oś stoi pod nazwą modelu (osobna kolumna osi jest ukryta). */}
                  <span className="block text-cichy lg:hidden">{t.osy[r.model.os]}</span>
                </td>
              )}
              {zModelem && r.model && (
                <td
                  role="cell"
                  className={`${KOM} max-lg:hidden`}
                >
                  {t.osy[r.model.os]}
                </td>
              )}
              <td
                role="cell"
                className={`${KOM} max-lg:col-span-2 max-lg:text-right max-lg:text-cichy ${zModelem ? "max-lg:col-start-3 max-lg:row-start-2" : ""}`}
              >
                {r.pr}
              </td>
              <td
                role="cell"
                className={`${KOM} ${zModelem ? "max-lg:col-span-2 max-lg:col-start-1 max-lg:row-start-2" : zWariantem ? "max-lg:col-span-3" : "max-lg:col-span-4"}`}
              >
                <span className="font-medium whitespace-nowrap">{r.indeks}</span>
                {r.indeksAlt && <span className="whitespace-nowrap"> ({r.indeksAlt})</span>}
                {opis && <span className="block text-maly text-cichy">{opis}</span>}
              </td>
              {zWariantem && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-lg:text-right max-lg:text-cichy`}>
                  {r.wariant ?? "–"}
                </td>
              )}
              {brakEU ? (
                <td role="cell" colSpan={3} className={`${KOM} text-maly text-cichy max-lg:col-span-3 max-lg:mt-1`}>
                  {t.brakEU}
                  <span className="lg:hidden">{r.glebokosc == null ? t.brakGlebokosci : ""}</span>.
                </td>
              ) : (
                <>
                  <td role="cell" data-l={t.krotko.opor} className={`${KOM} max-lg:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.opor} brak={t.brakDanych} />
                  </td>
                  <td role="cell" data-l={t.krotko.mokry} className={`${KOM} max-lg:mt-1 ${ETYK}`}>
                    <KlasaEU klasa={r.przyczepnosc} brak={t.brakDanych} />
                  </td>
                  <td
                    role="cell"
                    data-l={t.krotko.halas}
                    className={`${KOM} whitespace-nowrap max-lg:mt-1 lg:text-right ${ETYK}`}
                  >
                    {halas(r)}
                  </td>
                </>
              )}
              <td
                role="cell"
                data-l={t.krotko.glebokosc}
                className={`whitespace-nowrap max-lg:mt-1 lg:py-2.5 lg:text-right lg:align-top ${brakEU && r.glebokosc == null ? "max-lg:hidden" : ""} ${ETYK}`}
              >
                {glebokosc(r, j)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
