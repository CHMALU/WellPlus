"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

type Zakladka = { id: string; nazwa: string; opis: string };

const CYKL_MS = 7000;

/**
 * Przełącznik modeli (element charakteru starej strony: duża opona na karcie i zakładki-pigułki).
 * Panele renderuje serwer (wszystkie są w HTML), tu tylko wybór aktywnego. Jedyny zaplanowany ruch strony:
 * pasek czasu pod aktywną zakładką (7 s), potem następny model. Automat stoi, gdy przełącznik jest poza ekranem,
 * pod kursorem albo z fokusem w środku; wyłącza się po wyborze modelu i przy prefers-reduced-motion.
 */
export function PrzelacznikModeli({
  zakladki,
  naglowek,
  children,
}: {
  zakladki: Zakladka[];
  /** Nagłówek sekcji: stoi w lewej kolumnie obok zakładek. */
  naglowek: React.ReactNode;
  children: React.ReactNode;
}) {
  const panele = Children.toArray(children);
  const [aktywny, ustawAktywny] = useState(0);
  const [automat, ustawAutomat] = useState(false);
  const [wstrzymany, ustawWstrzymany] = useState({ ekran: true, mysz: false, fokus: false });
  const korzen = useRef<HTMLDivElement>(null);
  const przyciski = useRef<(HTMLButtonElement | null)[]>([]);

  // Start automatu tylko bez prefers-reduced-motion; model z adresu (#power-d) wybiera zakładkę.
  useEffect(() => {
    const zAdresu = () => {
      const i = zakladki.findIndex((z) => `#${z.id}` === window.location.hash);
      if (i >= 0) {
        ustawAktywny(i);
        ustawAutomat(false);
        // Kotwica #power-… nie ma własnego elementu: przewijamy do całego przełącznika.
        korzen.current?.closest("section")?.scrollIntoView();
        return true;
      }
      return false;
    };
    const ruch = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!zAdresu()) ustawAutomat(ruch);
    window.addEventListener("hashchange", zAdresu);
    return () => window.removeEventListener("hashchange", zAdresu);
  }, [zakladki]);

  useEffect(() => {
    const el = korzen.current;
    if (!el) return;
    const obs = new IntersectionObserver(([w]) => ustawWstrzymany((s) => ({ ...s, ekran: !w.isIntersecting })), {
      threshold: 0.5,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Na wąskim ekranie pasek zakładek przewija się w poziomie: aktywna zakładka zawsze widoczna (bez przewijania strony).
  useEffect(() => {
    const b = przyciski.current[aktywny];
    const pasek = b?.parentElement;
    if (!b || !pasek || pasek.scrollWidth <= pasek.clientWidth) return;
    const plynnie = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pasek.scrollTo({ left: b.offsetLeft - (pasek.clientWidth - b.offsetWidth) / 2, behavior: plynnie ? "smooth" : "auto" });
  }, [aktywny]);

  const wybierz = useCallback(
    (i: number, fokus = false) => {
      const n = (i + zakladki.length) % zakladki.length;
      ustawAktywny(n);
      ustawAutomat(false);
      if (fokus) przyciski.current[n]?.focus();
    },
    [zakladki.length],
  );

  const klawisze = (e: React.KeyboardEvent) => {
    const mapa: Record<string, number> = { ArrowRight: aktywny + 1, ArrowLeft: aktywny - 1, Home: 0, End: -1 };
    if (e.key in mapa) {
      e.preventDefault();
      wybierz(mapa[e.key], true);
    }
  };

  const stoi = wstrzymany.ekran || wstrzymany.mysz || wstrzymany.fokus;

  return (
    <div
      ref={korzen}
      className="grid gap-y-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-x-14 lg:gap-x-20"
      onMouseEnter={() => ustawWstrzymany((s) => ({ ...s, mysz: true }))}
      onMouseLeave={() => ustawWstrzymany((s) => ({ ...s, mysz: false }))}
      onFocus={() => ustawWstrzymany((s) => ({ ...s, fokus: true }))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) ustawWstrzymany((s) => ({ ...s, fokus: false }));
      }}
    >
      <div className="min-w-0 md:self-end">{naglowek}</div>
      <div className="flex min-w-0 items-center gap-2 md:self-end">
        <div
          role="tablist"
          aria-label="Modele WellPlus"
          onKeyDown={klawisze}
          className="relative flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-pigulka bg-marka p-1.5 [scrollbar-width:none] sm:flex-none"
        >
          {zakladki.map((z, i) => (
            <button
              key={z.id}
              ref={(el) => {
                przyciski.current[i] = el;
              }}
              id={`zakladka-${z.id}`}
              type="button"
              role="tab"
              aria-selected={i === aktywny}
              aria-controls={`panel-${z.id}`}
              tabIndex={i === aktywny ? 0 : -1}
              onClick={() => wybierz(i)}
              className="relative min-h-11 shrink-0 overflow-hidden rounded-pigulka px-3.5 font-marka text-[0.9375rem] font-medium whitespace-nowrap text-bialy hover:bg-marka-ciemna aria-selected:bg-bialy aria-selected:text-marka sm:px-4"
            >
              {z.nazwa}
              {i === aktywny && automat && (
                <span aria-hidden="true" className="absolute inset-x-3 bottom-1 h-[3px] rounded-pigulka bg-marka/20" />
              )}
              {i === aktywny && automat && (
                <span
                  aria-hidden="true"
                  key={aktywny}
                  onAnimationEnd={() => ustawAktywny((a) => (a + 1) % zakladki.length)}
                  className="pasek-czasu absolute inset-x-3 bottom-1 h-[3px] origin-left rounded-pigulka bg-marka"
                  style={{ animationDuration: `${CYKL_MS}ms`, animationPlayState: stoi ? "paused" : "running" }}
                />
              )}
            </button>
          ))}
        </div>
        {automat && (
          <button
            type="button"
            onClick={() => ustawAutomat(false)}
            aria-label="Zatrzymaj przełączanie modeli"
            title="Zatrzymaj"
            className="grid size-11 shrink-0 place-items-center rounded-pigulka border border-linia-mocna bg-bialy hover:border-tekst"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
              <rect x="3" y="2" width="3.5" height="12" rx="1" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
            </svg>
          </button>
        )}
      </div>

      {panele.map((p, i) => (
        <div
          key={zakladki[i].id}
          id={`panel-${zakladki[i].id}`}
          role="tabpanel"
          aria-labelledby={`zakladka-${zakladki[i].id}`}
          hidden={i !== aktywny}
          className="md:col-span-2"
        >
          {p}
        </div>
      ))}
    </div>
  );
}
