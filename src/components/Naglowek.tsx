import Link from "next/link";
import { IMPORTER } from "@/lib/strona";

const LINKI = [
  { href: "/#modele", tekst: "Modele" },
  { href: "/opony-ciezarowe", tekst: "Rozmiary" },
  { href: "/#kontakt", tekst: "Kontakt" },
];

/**
 * Nagłówek bez tła (jak w 2023): na stronie głównej zdjęcie z pierwszego ekranu wchodzi pod niego od góry,
 * dlatego telefon jest białą pigułką czytelną także na zdjęciu.
 */
export function Naglowek() {
  const tel = IMPORTER.telefony[0];
  return (
    <header className="relative z-10">
      <div className="mx-auto flex max-w-strona flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 md:gap-x-10 md:px-8 md:py-5">
        <Link href="/" className="shrink-0" aria-label="WellPlus, strona główna">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG */}
          <img src="/logo.svg" alt="" width={168} height={25} className="h-[21px] w-auto sm:h-[24px] md:h-[28px]" />
        </Link>
        <nav aria-label="Główna" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex gap-7 font-marka text-[0.9375rem] font-medium">
            {LINKI.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 underline-offset-[6px] hover:text-marka hover:underline">
                  {l.tekst}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={tel.href}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-pigulka bg-bialy px-3.5 sm:px-4 font-marka text-[0.9375rem] font-medium tabular-nums whitespace-nowrap shadow-[0_2px_10px_rgb(60_10_15/0.12)] hover:text-marka"
        >
          <span className="hidden font-normal text-cichy sm:inline">Importer</span>
          {tel.wyswietl}
        </a>
      </div>
    </header>
  );
}
