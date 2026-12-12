"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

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
 */
export function WyborModelu({
  modele,
  etykieta,
  children,
}: {
  modele: Model[];
  /** Nazwa listy zakładek w języku strony („Bieżniki WellPlus”). */
  etykieta: string;
  children: React.ReactNode;
}) {
  const panele = Children.toArray(children);
  const [aktywny, ustawAktywny] = useState(0);
  const [kierunek, ustawKierunek] = useState(1);
  /** Poprzedni model (wyjeżdża); null przed pierwszą zmianą: pierwszy panel stoi bez animacji. */
  const [poprzedni, ustawPoprzedni] = useState<number | null>(null);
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

  // Model z adresu (#power-d, szybki wybór osi na pierwszym ekranie): wybór i przewinięcie do sekcji.
  useEffect(() => {
    const zAdresu = () => {
      const i = modele.findIndex((m) => `#${m.id}` === window.location.hash);
      if (i < 0) return;
      wybierz(i);
      korzen.current?.closest("section")?.scrollIntoView();
    };
    zAdresu();
    window.addEventListener("hashchange", zAdresu);
    return () => window.removeEventListener("hashchange", zAdresu);
  }, [modele, wybierz]);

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
            onClick={() => wybierz(i)}
            className="group flex min-w-0 flex-col items-center px-1 pt-2 pb-4 text-center md:pb-5"
          >
            <span
              aria-hidden="true"
              className="flex h-20 items-end opacity-55 transition-[translate,opacity] duration-300 ease-out group-hover:-translate-y-1 group-hover:opacity-90 group-aria-selected:-translate-y-2 group-aria-selected:opacity-100 sm:h-28 md:h-36 [&_img]:h-full [&_img]:w-auto"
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
