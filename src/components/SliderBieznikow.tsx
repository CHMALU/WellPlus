"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

type Grupa = { id: string; modele: string[] };
/** Stała pusta lista: domyślne `[]` w parametrach byłoby nowe przy każdym renderze i restartowało efekt adresu. */
const BEZ_GRUP: Grupa[] = [];

type Model = {
  id: string;
  /** Część nazwy po „POWER” (S, D, T, A, D+). */
  kod: string;
  nazwa: string;
  os: string;
  /** Opony modelu: jedna albo dwa warianty bieżnika (obraz z serwera, podpis „3 rowki”). */
  opony: { obraz: React.ReactNode; podpis: string }[];
};

/**
 * Slider bieżników (v3, uwagi Dawida: sekcja „rozlana”, „nie siedzi”; wolno zmienić w całości). Jedna scena w czerwieni
 * marki: opony stoją na jednej taśmie, wybrana duża wystaje ponad górną krawędź sceny, następne czekają mniejsze po
 * prawej, za nią stoi litera modelu. Zmiana przesuwa całą taśmę (`--o` = odległość od wybranej, globals.css). Wybór:
 * zakładki nad sceną, strzałki, klik w oponę obok, przeciągnięcie palcem, klawiatura. Bez automatu.
 *
 * Panele z tekstem renderuje serwer (cała treść w HTML), leżą w jednej komórce siatki, nieaktywne są `inert`.
 * Adres: #power-d wybiera model, kotwica grupy (#na-budowe z kart zastosowań) pierwszy model grupy.
 */
export function SliderBieznikow({
  modele,
  etykieta,
  grupy = BEZ_GRUP,
  napisy,
  children,
}: {
  modele: Model[];
  /** Nazwa listy zakładek w języku strony („Bieżniki WellPlus”). */
  etykieta: string;
  grupy?: Grupa[];
  napisy: { poprzedni: string; nastepny: string; wariant: string };
  children: React.ReactNode;
}) {
  const panele = Children.toArray(children);
  const [aktywny, ustawAktywny] = useState(0);
  /** Wybrany wariant bieżnika w każdym modelu (0 = pierwszy). */
  const [warianty, ustawWarianty] = useState<Record<string, number>>({});
  const korzen = useRef<HTMLDivElement>(null);
  const zakladki = useRef<(HTMLButtonElement | null)[]>([]);
  const start = useRef<{ x: number; y: number } | null>(null);
  /** Przeciągnięcie kończy się też kliknięciem w oponę pod palcem; to kliknięcie pomijamy. */
  const przeciagniete = useRef(false);

  const wybierz = useCallback(
    (i: number, fokus = false) => {
      const n = Math.max(0, Math.min(modele.length - 1, i));
      ustawAktywny(n);
      if (fokus) zakladki.current[n]?.focus();
    },
    [modele.length],
  );

  // Model albo grupa z adresu: wybór i przewinięcie do sekcji. Kliknięcie tej samej kotwicy drugi raz nie zmienia
  // adresu (brak hashchange), więc kliknięcia w takie odnośniki obsługujemy też wprost.
  useEffect(() => {
    const obsluz = (hash: string) => {
      const cel = grupy.find((x) => `#${x.id}` === hash)?.modele[0] ?? hash.slice(1);
      const i = modele.findIndex((m) => m.id === cel);
      if (i < 0) return;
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

  const klawisze = (e: React.KeyboardEvent) => {
    const mapa: Record<string, number> = {
      ArrowRight: (aktywny + 1) % modele.length,
      ArrowLeft: (aktywny - 1 + modele.length) % modele.length,
      Home: 0,
      End: modele.length - 1,
    };
    if (e.key in mapa) {
      e.preventDefault();
      wybierz(mapa[e.key], true);
    }
  };

  const m = modele[aktywny];
  const strzalka = (kierunek: 1 | -1, opis: string) => (
    <button
      type="button"
      aria-label={opis}
      disabled={kierunek < 0 ? aktywny === 0 : aktywny === modele.length - 1}
      onClick={() => wybierz(aktywny + kierunek)}
      className="grid size-12 place-items-center rounded-pigulka bg-bialy text-marka hover:bg-tint disabled:bg-transparent disabled:text-bialy/60 disabled:ring-1 disabled:ring-bialy/50 disabled:ring-inset"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 fill-none stroke-current stroke-2 ${kierunek < 0 ? "-scale-x-100" : ""}`}>
        <path d="M7 3.5 13.5 10 7 16.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <div ref={korzen}>
      <div
        role="tablist"
        aria-label={etykieta}
        onKeyDown={klawisze}
        className="grid grid-cols-5 gap-1.5 md:flex md:gap-2"
      >
        {modele.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              zakladki.current[i] = el;
            }}
            id={`zakladka-${x.id}`}
            type="button"
            role="tab"
            aria-selected={i === aktywny}
            aria-controls={`panel-${x.id}`}
            tabIndex={i === aktywny ? 0 : -1}
            onClick={() => wybierz(i)}
            className="inline-flex min-h-12 items-baseline justify-center gap-2 rounded-pigulka bg-bialy px-2 font-marka leading-[3rem] whitespace-nowrap hover:text-marka aria-selected:bg-tekst aria-selected:text-bialy md:px-5"
          >
            <span className="sr-only">POWER </span>
            <span className="text-[1.125rem] font-semibold">{x.kod}</span>
            <span className="text-maly max-lg:sr-only">{x.os}</span>
          </button>
        ))}
      </div>

      {/* Scena: miejsce nad nią (pt) jest na wystającą oponę. */}
      <div
        className="scena-bieznikow relative mt-3 touch-pan-y pt-10 select-none lg:pt-14"
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (przeciagniete.current) e.stopPropagation();
          przeciagniete.current = false;
        }}
        onPointerDown={(e) => {
          przeciagniete.current = false;
          start.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const s = start.current;
          start.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(e.clientY - s.y)) {
            przeciagniete.current = true;
            wybierz(aktywny + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        <div className="relative rounded-karta bg-marka text-bialy">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-karta">
            {modele.map((x, i) => (
              <span key={x.id} data-aktywna={i === aktywny ? "" : undefined} className="litera-modelu font-marka">
                {x.kod}
              </span>
            ))}
          </div>

          <div className="tasma-okno pointer-events-none absolute inset-x-0 -top-10 h-[21.5rem] overflow-hidden lg:-top-14 lg:bottom-0 lg:h-auto lg:rounded-b-karta">
            {modele.map((x, i) => {
              const o = i - aktywny;
              return (
                <div
                  key={x.id}
                  data-opona={x.id}
                  style={{ "--o": o, zIndex: 10 - Math.abs(o) } as React.CSSProperties}
                  className={`opona-na-tasmie ${o === 0 ? "" : o < 0 ? "opona-minela" : "opona-czeka"}`}
                >
                  <span aria-hidden="true" className="opona-cien" />
                  {x.opony.map((w, n) => (
                    <span
                      key={w.podpis || n}
                      aria-hidden={(warianty[x.id] ?? 0) !== n || undefined}
                      onClick={() => wybierz(i)}
                      className={`absolute inset-0 flex items-end justify-center transition-opacity duration-300 [&_img]:h-full [&_img]:w-auto [&_img]:max-w-none ${
                        (warianty[x.id] ?? 0) === n ? (o < 0 ? "" : "pointer-events-auto cursor-pointer") : "opacity-0"
                      }`}
                    >
                      {w.obraz}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>

          <div className="relative grid px-6 pt-[24.5rem] pb-9 lg:min-h-[33rem] lg:w-[47%] lg:pt-14 lg:pb-28 lg:px-14">
            {panele.map((p, i) => (
              <div
                key={modele[i].id}
                id={`panel-${modele[i].id}`}
                role="tabpanel"
                aria-labelledby={`zakladka-${modele[i].id}`}
                tabIndex={i === aktywny ? 0 : -1}
                inert={i !== aktywny}
                className={`outline-offset-8 outline-bialy [grid-area:1/1] ${i === aktywny ? "panel-aktywny" : "panel-ukryty"}`}
              >
                {p}
              </div>
            ))}
          </div>

          {/* Telefon: tuż pod oponą, żeby po dotknięciu strzałki było widać, co się zmieniło. */}
          <div className="absolute inset-x-6 top-[20rem] z-20 flex items-center gap-2 lg:top-auto lg:bottom-10 lg:inset-x-14">
            {strzalka(-1, napisy.poprzedni)}
            {strzalka(1, napisy.nastepny)}
            {m.opony.length > 1 && (
              <div role="group" aria-label={napisy.wariant} className="ml-auto flex rounded-pigulka bg-marka-ciemna p-1 lg:ml-4">
                {m.opony.map((w, n) => (
                  <button
                    key={w.podpis}
                    type="button"
                    aria-pressed={(warianty[m.id] ?? 0) === n}
                    onClick={() => ustawWarianty((v) => ({ ...v, [m.id]: n }))}
                    className="min-h-10 rounded-pigulka px-3.5 font-marka text-maly font-medium whitespace-nowrap aria-pressed:bg-bialy aria-pressed:text-tekst"
                  >
                    {w.podpis}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
