"use client";

import { useState } from "react";
import type { Model, Os, Rozmiar } from "@/dane/modele";
import type { TekstyTabeli } from "@/components/TabelaRozmiarow";
import { TabelaRozmiarow } from "@/components/TabelaRozmiarow";
import type { Jezyk } from "@/i18n/jezyki";
import type { Slownik } from "@/i18n/slownik";
import { cale, kotwicaObreczy, pozycji } from "@/lib/format";

type Wiersz = Rozmiar & { model: Model };
/** Grupa obręczy z gotowym nagłówkiem i podpisem tabeli w języku strony. */
type Grupa = { obrecz: string; naglowek: string; podpis: string; wiersze: Wiersz[] };

/** Teksty w języku strony (same napisy: props komponentu klienta muszą dać się przesłać z serwera). */
export type TekstyKatalogu = {
  tabela: TekstyTabeli;
  filtr: Omit<Slownik["filtr"], "obreczNaglowek">;
  kotwice: Slownik["kotwice"];
};

const FILTRY: (Os | "wszystkie-filtr")[] = ["wszystkie-filtr", "prowadząca", "napędowa", "naczepa"];

/**
 * Tabele rozmiarów pogrupowane obręczą, z filtrem osi. HTML z builda pokazuje wszystko (działa bez JS);
 * filtr tylko ukrywa wiersze. POWER A („wszystkie osie”) pasuje do każdego filtra.
 */
export function KatalogRozmiarow({ j, t, grupy }: { j: Jezyk; t: TekstyKatalogu; grupy: Grupa[] }) {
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
            {t.filtr.os}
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
                {f === "wszystkie-filtr" ? t.filtr.wszystkie : t.tabela.osy[f]}
              </button>
            ))}
          </div>
          <span id="filtr-obrecz" className="text-maly text-cichy max-md:mt-2">
            {t.filtr.obrecz}
          </span>
          <nav aria-labelledby="filtr-obrecz" className="flex flex-wrap items-center gap-2">
            {grupy.map((g) => (
              <a
                key={g.obrecz}
                href={`#${kotwicaObreczy(g.obrecz, t.kotwice.obrecz)}`}
                className="inline-flex min-h-11 items-center rounded-pigulka border border-linia-mocna bg-bialy px-4 font-dane font-medium tabular-nums hover:border-tekst"
              >
                {cale(g.obrecz, j)}
              </a>
            ))}
            <span className="ml-2 text-maly text-cichy" aria-live="polite">
              {pozycji(ile, j)},{" "}
              <a href={`#${t.kotwice.legenda}`} className="underline underline-offset-2 hover:text-tekst">
                {t.filtr.jakCzytac}
              </a>
            </span>
          </nav>
        </div>
      </div>

      {widoczne.map((g) => (
        <section
          key={g.obrecz}
          id={kotwicaObreczy(g.obrecz, t.kotwice.obrecz)}
          aria-labelledby={`${kotwicaObreczy(g.obrecz, t.kotwice.obrecz)}-t`}
          className="scroll-mt-4 pt-10 md:scroll-mt-32"
        >
          <h2 id={`${kotwicaObreczy(g.obrecz, t.kotwice.obrecz)}-t`} className="mb-4 text-naglowek">
            {g.naglowek}
          </h2>
          {g.wiersze.length ? (
            <div className="md:rounded-karta md:border md:border-linia md:bg-bialy md:px-6 md:py-4">
              <TabelaRozmiarow
                j={j}
                t={t.tabela}
                wiersze={g.wiersze}
                podpis={g.podpis}
                zModelem
                kotwice
              />
            </div>
          ) : (
            <p className="text-cichy">{t.filtr.brakNaOs}</p>
          )}
        </section>
      ))}
    </>
  );
}
