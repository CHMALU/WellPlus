"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

type Grupa = { id: string; modele: string[]; opis: string };
/** Stała pusta lista: domyślne `[]` w parametrach byłoby nowe przy każdym renderze i restartowało efekt adresu. */
const BEZ_GRUP: Grupa[] = [];

type Model = {
  id: string;
  /** Część nazwy po „POWER” (S, D, T, A, D+). */
  kod: string;
  nazwa: string;
  os: string;
  /** Mała opona do półki (Obraz z serwera). */
  miniatura: React.ReactNode;
};

/**
 * Wybór bieżnika: wszystkie opony stoją na „półce” w jednej skali (wybór = zakładka), pod nią scena wybranego
 * modelu. Bez automatu i paska czasu: model zmienia się tylko na kliknięcie. Zmiana ma kierunek: poprzedni model
 * wyjeżdża w jedną stronę, nowy wjeżdża z tej, po której stał na półce (`.panel-wchodzi`/`.panel-wychodzi` +
 * `--kierunek` w globals.css), wskaźnik pod półką jedzie do wybranej opony. Panele leżą w jednej komórce siatki
 * (wysokość = najwyższy panel, nic pod sekcją nie skacze); nieaktywne są niewidoczne i `inert`. Wszystko bez ruchu
 * przy prefers-reduced-motion. Panele renderuje serwer (cała treść w HTML).
 *
 * Grupy (karty zastosowań nad sekcją, kotwica np. #na-budowe): pasujące opony na półce podnoszą się i jaśnieją,
 * pozostałe przygasają, wybrany jest pierwszy model grupy; wiersz pod półką mówi, co wyróżniono, i zdejmuje
 * wyróżnienie. Wybór modelu spoza grupy też je zdejmuje.
 */
export function WyborModelu({
  modele,
  etykieta,
  grupy = BEZ_GRUP,
  pokazWszystkie = "",
  children,
}: {
  modele: Model[];
  /** Nazwa listy zakładek w języku strony („Bieżniki WellPlus”). */
  etykieta: string;
  /** Kotwica grupy, modele (id) i opis do wiersza pod półką („Transport regionalny: POWER S, …”). */
  grupy?: Grupa[];
  pokazWszystkie?: string;
  children: React.ReactNode;
}) {
  const panele = Children.toArray(children);
  const [aktywny, ustawAktywny] = useState(0);
  const [kierunek, ustawKierunek] = useState(1);
  /** Poprzedni model (wyjeżdża); null przed pierwszą zmianą: pierwszy panel stoi bez animacji. */
  const [poprzedni, ustawPoprzedni] = useState<number | null>(null);
  const [grupa, ustawGrupa] = useState<string | null>(null);
  const korzen = useRef<HTMLDivElement>(null);
  const przyciski = useRef<(HTMLButtonElement | null)[]>([]);

  const wybierz = useCallback((i: number, fokus = false) => {
    const n = (i + modele.length) % modele.length;
    ustawAktywny((a) => {
      if (n !== a) {
        ustawKierunek(n > a ? 1 : -1);
        ustawPoprzedni(a);
      }
      return n;
    });
    if (fokus) przyciski.current[n]?.focus();
  }, [modele.length]);

  // Model albo grupa z adresu (#power-d z szybkiego wyboru osi, #na-budowe z karty zastosowania): wybór
  // i przewinięcie do sekcji. Kliknięcie tej samej kotwicy drugi raz nie zmienia adresu (brak hashchange),
  // więc kliknięcia w takie odnośniki obsługujemy też wprost.
  useEffect(() => {
    const obsluz = (hash: string) => {
      const g = grupy.find((x) => `#${x.id}` === hash);
      const i = g ? modele.findIndex((m) => m.id === g.modele[0]) : modele.findIndex((m) => `#${m.id}` === hash);
      if (i < 0) return;
      ustawGrupa(g ? g.id : null);
      wybierz(i);
      korzen.current?.closest("section")?.scrollIntoView();
    };
    const zAdresu = () => obsluz(window.location.hash);
    const klik = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (a?.hash && a.pathname === window.location.pathname && a.hash === window.location.hash) obsluz(a.hash);
    };
    zAdresu();
    window.addEventListener("hashchange", zAdresu);
    document.addEventListener("click", klik);
    return () => {
      window.removeEventListener("hashchange", zAdresu);
      document.removeEventListener("click", klik);
    };
  }, [modele, grupy, wybierz]);

  const wyroznione = grupy.find((g) => g.id === grupa);
  const zdejmijGrupe = () => {
    ustawGrupa(null);
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const klawisze = (e: React.KeyboardEvent) => {
    const mapa: Record<string, number> = { ArrowRight: aktywny + 1, ArrowLeft: aktywny - 1, Home: 0, End: -1 };
    if (e.key in mapa) {
      e.preventDefault();
      wybierz(mapa[e.key], true);
    }
  };

  return (
    <div ref={korzen} style={{ "--kierunek": kierunek } as React.CSSProperties}>
      <div role="tablist" aria-label={etykieta} onKeyDown={klawisze} className="relative grid grid-cols-5 border-b border-linia-mocna/40">
        {modele.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => {
              przyciski.current[i] = el;
            }}
            id={`zakladka-${m.id}`}
            type="button"
            role="tab"
            aria-selected={i === aktywny}
            aria-controls={`panel-${m.id}`}
            tabIndex={i === aktywny ? 0 : -1}
            onClick={() => {
              wybierz(i);
              if (wyroznione && !wyroznione.modele.includes(m.id)) zdejmijGrupe();
            }}
            className="group flex min-w-0 flex-col items-center px-1 pt-2 pb-4 text-center md:pb-5"
          >
            <span
              aria-hidden="true"
              className={`flex h-20 items-end transition-[translate,opacity] duration-300 ease-out group-hover:-translate-y-1 group-hover:opacity-90 group-aria-selected:-translate-y-2 group-aria-selected:opacity-100 sm:h-28 md:h-36 [&_img]:h-full [&_img]:w-auto ${
                !wyroznione ? "opacity-55" : wyroznione.modele.includes(m.id) ? "-translate-y-1 opacity-90" : "opacity-20"
              }`}
            >
              {m.miniatura}
            </span>
            <span className="mt-3 block font-marka text-maly leading-tight text-cichy">
              <span className="max-sm:sr-only">POWER </span>
              <span className="block text-[1.25rem] font-semibold text-tekst transition-colors group-hover:text-marka group-aria-selected:text-marka md:text-[1.5rem]">
                {m.kod}
              </span>
            </span>
            <span className="mt-0.5 hidden text-maly text-cichy md:block">{m.os}</span>
          </button>
        ))}
        {/* Wskaźnik wybranego modelu: jedna kreska jedzie pod półką (szerokość kolumny = 1/5). */}
        <span
          aria-hidden="true"
          className="absolute -bottom-px left-0 flex w-1/5 justify-center transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${aktywny * 100}%)` }}
        >
          <span className="h-[3px] w-2/3 rounded-pigulka bg-marka" />
        </span>
      </div>

      {/* Wiersz wyróżnienia: kontener zawsze w DOM (role="status"), żeby czytnik ekranu ogłosił zmianę. */}
      <div role="status" className="text-maly">
        {wyroznione && (
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="font-marka font-medium">{wyroznione.opis}</span>
            <button
              type="button"
              onClick={zdejmijGrupe}
              className="min-h-11 font-marka font-medium text-cichy underline decoration-marka decoration-2 underline-offset-4 hover:text-tekst"
            >
              {pokazWszystkie}
            </button>
          </p>
        )}
      </div>

      <div className="grid pt-10 md:pt-14">
        {panele.map((p, i) => (
          <div
            key={modele[i].id}
            id={`panel-${modele[i].id}`}
            role="tabpanel"
            aria-labelledby={`zakladka-${modele[i].id}`}
            tabIndex={i === aktywny ? 0 : -1}
            inert={i !== aktywny}
            className={`[grid-area:1/1] ${
              i === aktywny
                ? poprzedni === null
                  ? ""
                  : "panel-wchodzi"
                : i === poprzedni
                  ? "panel-wychodzi invisible"
                  : "invisible"
            }`}
          >
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
