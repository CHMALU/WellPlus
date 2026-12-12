"use client";

import { useEffect, useState } from "react";

/**
 * Obudowa nagłówka: przyklejona u góry; u samej góry strony przezroczysta (zdjęcie pierwszego ekranu wchodzi pod
 * nią jak w 2023), po przewinięciu dostaje tło papieru z rozmyciem i linię. `viewTransitionName`: nagłówek stoi
 * w miejscu przy przejściu między podstronami (globals.css).
 */
export function NaglowekPrzyklejony({ children }: { children: React.ReactNode }) {
  const [przewiniete, ustaw] = useState(false);
  useEffect(() => {
    const sprawdz = () => ustaw(window.scrollY > 8);
    sprawdz();
    window.addEventListener("scroll", sprawdz, { passive: true });
    return () => window.removeEventListener("scroll", sprawdz);
  }, []);
  return (
    <header
      data-przewiniete={przewiniete ? "" : undefined}
      style={{ viewTransitionName: "naglowek" }}
      className="sticky top-0 z-30 transition-[background-color,box-shadow,backdrop-filter] duration-200 data-przewiniete:bg-papier/90 data-przewiniete:shadow-[0_1px_0_var(--color-linia),0_10px_24px_-18px_rgb(60_10_15/0.35)] data-przewiniete:backdrop-blur-md"
    >
      {children}
    </header>
  );
}
