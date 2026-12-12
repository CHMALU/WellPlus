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
      {/* Pasek filtrów w kolumnie treści (bez wystawania poza nią); przyklejony od md. */}
      <div className="border-b border-linia bg-papier py-3 md:sticky md:top-(--naglowek) md:z-10">
        <div className="grid items-center gap-x-3 gap-y-1.5 md:grid-cols-[4.5rem_1fr] md:gap-y-2">
          <span id="filtr-os" className="text-maly text-cichy">
            Oś
          </span>
          <div role="group" aria-labelledby="filtr-os" className="flex flex-wrap gap-2">
            {FILTRY.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={os === f}
                onClick={() => ustawOs(f)}
                className="min-h-11 rounded-pigulka border border-linia-mocna bg-bialy px-4 font-medium hover:border-tekst aria-pressed:border-marka aria-pressed:bg-marka aria-pressed:text-bialy"
              >
                {f === "wszystkie-filtr" ? "wszystkie" : OS_NAZWA[f]}
              </button>
            ))}
          </div>
          <span id="filtr-obrecz" className="text-maly text-cichy max-md:mt-2">
            Obręcz
          </span>
          <nav aria-labelledby="filtr-obrecz" className="flex flex-wrap items-center gap-2">
            {grupy.map((g) => (
              <a
                key={g.obrecz}
                href={`#${kotwicaObreczy(g.obrecz)}`}
                className="inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna bg-bialy px-4 font-dane font-medium tabular-nums hover:border-tekst"
              >
                {cale(g.obrecz)}
              </a>
            ))}
            <span className="ml-2 text-maly text-cichy" aria-live="polite">
              {pozycji(ile)},{" "}
              <a href="#legenda" className="underline underline-offset-2 hover:text-tekst">
                jak czytać oznaczenia
              </a>
            </span>
          </nav>
        </div>
      </div>

      {widoczne.map((g) => (
        <section
          key={g.obrecz}
          id={kotwicaObreczy(g.obrecz)}
          aria-labelledby={`${kotwicaObreczy(g.obrecz)}-t`}
          className="scroll-mt-4 pt-10 md:scroll-mt-32"
        >
          <h2 id={`${kotwicaObreczy(g.obrecz)}-t`} className="mb-4 text-naglowek">
            Obręcz {cale(g.obrecz)}
          </h2>
          {g.wiersze.length ? (
            <div className="md:rounded-karta md:border md:border-linia md:bg-bialy md:px-6 md:py-4">
              <TabelaRozmiarow
                wiersze={g.wiersze}
                podpis={`Opony WellPlus na obręcz ${cale(g.obrecz)}`}
                zModelem
                kotwice
              />
            </div>
          ) : (
            <p className="text-cichy">Brak rozmiarów na tę oś.</p>
          )}
        </section>
      ))}
    </>
  );
}
