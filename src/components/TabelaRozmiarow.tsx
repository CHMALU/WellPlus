import Link from "next/link";
import type { Model, Rozmiar } from "@/dane/modele";
import { OS_NAZWA } from "@/dane/modele";
import { KlasaEU } from "@/components/KlasaEU";
import { rozszyfruj } from "@/dane/indeksy";
import { glebokosc, halas, kotwicaRozmiaru, pokazRozmiar } from "@/lib/format";

type Wiersz = Rozmiar & { model?: Model };

// Na telefonie (poniżej md) ta sama tabela układa każdy wiersz w siatkę 4 kolumn; etykiety komórek
// z atrybutu data-l. Role ARIA trzymają semantykę tabeli, gdy CSS zmienia display (Safari ją gubi).
const KOM = "md:py-2.5 md:pr-4 md:align-top";
const ETYK =
  "max-md:before:block max-md:before:text-maly max-md:before:text-cichy max-md:before:content-[attr(data-l)]";

/**
 * Tabela rozmiarów. `zModelem` dodaje kolumny modelu i osi (strona wszystkich rozmiarów),
 * `kotwice` nadaje pierwszemu wierszowi każdego rozmiaru id do linków ze strony głównej.
 */
export function TabelaRozmiarow({
  wiersze,
  podpis,
  zModelem = false,
  zWariantem = false,
  kotwice = false,
}: {
  wiersze: Wiersz[];
  podpis: string;
  zModelem?: boolean;
  zWariantem?: boolean;
  kotwice?: boolean;
}) {
  const byly = new Set<string>();
  return (
    <table role="table" className="w-full border-collapse text-left text-tabela tabular-nums max-md:block">
      <caption className="sr-only">{podpis}</caption>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row" className="border-b-2 border-tekst align-bottom text-maly font-semibold">
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Rozmiar
          </th>
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              Model
            </th>
          )}
          {zModelem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              Oś
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4">
            PR
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Indeks nośności i&nbsp;prędkości
          </th>
          {zWariantem && (
            <th role="columnheader" scope="col" className="py-2 pr-4">
              Bieżnik
            </th>
          )}
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Opór toczenia
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4">
            Przyczepność na mokrym
          </th>
          <th role="columnheader" scope="col" className="py-2 pr-4 text-right">
            Hałas
          </th>
          <th role="columnheader" scope="col" className="py-2 text-right">
            Głębokość bieżnika
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block max-md:border-t-2 max-md:border-tekst">
        {wiersze.map((r, i) => {
          const id = kotwice && !byly.has(r.rozmiar) ? kotwicaRozmiaru(r.rozmiar) : undefined;
          byly.add(r.rozmiar);
          const opis = rozszyfruj(r.indeks);
          return (
            <tr
              key={i}
              id={id}
              role="row"
              className="scroll-mt-32 border-b border-linia target:bg-marka/5 hover:bg-tlo-2 max-md:grid max-md:grid-cols-4 max-md:gap-x-3 max-md:gap-y-2 max-md:py-3.5"
            >
              <th
                role="rowheader"
                scope="row"
                className={`${KOM} font-semibold whitespace-nowrap max-md:col-span-3 max-md:text-wiekszy`}
              >
                {pokazRozmiar(r.rozmiar)}
              </th>
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-md:text-right`}>
                  <Link href={`/opony-ciezarowe/${r.model.slug}`} className="font-semibold text-marka hover:underline">
                    {r.model.nazwa}
                  </Link>
                </td>
              )}
              {zModelem && r.model && (
                <td role="cell" className={`${KOM} max-md:col-span-3 max-md:text-cichy`}>
                  {OS_NAZWA[r.model.os]}
                </td>
              )}
              <td role="cell" className={`${KOM} max-md:text-right max-md:text-cichy`}>
                {r.pr}
              </td>
              <td role="cell" className={`${KOM} ${zWariantem ? "max-md:col-span-3" : "max-md:col-span-4"}`}>
                <span className="whitespace-nowrap font-medium">{r.indeks}</span>
                {r.indeksAlt && <span className="whitespace-nowrap"> ({r.indeksAlt})</span>}
                {opis && <span className="block text-maly text-cichy">{opis}</span>}
              </td>
              {zWariantem && (
                <td role="cell" className={`${KOM} whitespace-nowrap max-md:text-right max-md:text-cichy`}>
                  {r.wariant ?? "–"}
                </td>
              )}
              <td role="cell" data-l="Opór" className={`${KOM} ${ETYK}`}>
                <KlasaEU klasa={r.opor} />
              </td>
              <td role="cell" data-l="Na mokrym" className={`${KOM} ${ETYK}`}>
                <KlasaEU klasa={r.przyczepnosc} />
              </td>
              <td role="cell" data-l="Hałas" className={`${KOM} md:text-right whitespace-nowrap ${ETYK}`}>
                {halas(r)}
              </td>
              <td
                role="cell"
                data-l="Głębokość"
                className={`md:py-2.5 md:align-top text-right whitespace-nowrap max-md:text-left ${ETYK}`}
              >
                {glebokosc(r)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
