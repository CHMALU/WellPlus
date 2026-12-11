"use client";

import { useState } from "react";
import type { Model, Os, Rozmiar } from "@/dane/modele";
import { OS_NAZWA } from "@/dane/modele";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import { cale, kotwicaObreczy, pozycji } from "@/lib/format";

type Wiersz = Rozmiar & { model: Model };
type Grupa = { obrecz: string; wiersze: Wiersz[] };

const FILTRY: (Os | "wszystkie-filtr")[] = ["wszystkie-filtr", "prowadząca", "napędowa", "naczepa"];

/**
 * Tabele rozmiarów pogrupowane obręczą, z filtrem osi. HTML z builda pokazuje wszystko (działa bez JS);
 * filtr tylko ukrywa wiersze. POWER A („wszystkie osie”) pasuje do każdego filtra.
 */
export function KatalogRozmiarow({ grupy }: { grupy: Grupa[] }) {
  const [os, ustawOs] = useState<Os | "wszystkie-filtr">("wszystkie-filtr");
  const pasuje = (w: Wiersz) => os === "wszystkie-filtr" || w.model.os === os || w.model.os === "wszystkie";
  const widoczne = grupy.map((g) => ({ ...g, wiersze: g.wiersze.filter(pasuje) }));
  const ile = widoczne.reduce((n, g) => n + g.wiersze.length, 0);

  return (
    <>
      <div className="-mx-5 md:sticky md:top-0 md:z-10 border-b border-linia bg-papier/95 px-5 py-3 backdrop-blur-sm md:-mx-8 md:px-8">
        <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <legend className="sr-only">Pokaż opony na</legend>
          <span aria-hidden="true" className="text-maly text-cichy">
            Oś:
          </span>
          <div className="flex flex-wrap gap-2">
            {FILTRY.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={os === f}
                onClick={() => ustawOs(f)}
                className="min-h-11 rounded-chip border border-linia-mocna bg-bialy px-3 font-medium aria-pressed:border-tekst aria-pressed:bg-tekst aria-pressed:text-bialy hover:border-tekst"
              >
                {f === "wszystkie-filtr" ? "wszystkie" : OS_NAZWA[f]}
              </button>
            ))}
          </div>
          <span className="text-maly text-cichy" aria-live="polite">
            {pozycji(ile)}
          </span>
        </fieldset>
        <nav aria-label="Obręcze" className="mt-2 flex gap-4 text-maly">
          {grupy.map((g) => (
            <a
              key={g.obrecz}
              href={`#${kotwicaObreczy(g.obrecz)}`}
              className="underline underline-offset-2 hover:text-marka"
            >
              {cale(g.obrecz)}
            </a>
          ))}
        </nav>
      </div>

      {widoczne.map((g) => (
        <section
          key={g.obrecz}
          id={kotwicaObreczy(g.obrecz)}
          aria-labelledby={`${kotwicaObreczy(g.obrecz)}-t`}
          className="scroll-mt-32 pt-10"
        >
          <h2 id={`${kotwicaObreczy(g.obrecz)}-t`} className="mb-4 text-naglowek font-semibold">
            Obręcz {cale(g.obrecz)}
          </h2>
          {g.wiersze.length ? (
            <TabelaRozmiarow
              wiersze={g.wiersze}
              podpis={`Opony WellPlus na obręcz ${cale(g.obrecz)}`}
              zModelem
              kotwice
            />
          ) : (
            <p className="text-cichy">Brak rozmiarów na tę oś.</p>
          )}
        </section>
      ))}
    </>
  );
}
